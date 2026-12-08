# Shared audio helpers for reels: Nepali TTS (Piper, voice "ne-google-medium", dataset OpenSLR 43, CC BY-SA 4.0)
# and an ORIGINAL generated music bed (sine-tone pad made with ffmpeg; no third-party music).
import subprocess, os, json
# DEFAULT LANGUAGE IS ENGLISH (Binod 9 Dec: Nepali TTS "sounds weird"; wants English, natural flow).
# English voice: Piper "en-us-libritts-high", dataset LibriTTS (OpenSLR 60), CC BY 4.0. Speaker via NIP_EN_SPEAKER.
LANG=os.environ.get("NIP_LANG","en")
VOICES={"ne":("/tmp/voices/med/ne-google-medium.onnx","ne-google-medium"),
        "en":("/tmp/voices/en/libritts/en-us-libritts-high.onnx","en-us-libritts-high")}
VOICE=VOICES[LANG][0]
DISCLOSURE={"en":"🔊 AI-generated voice (Piper TTS / LibriTTS, CC BY 4.0)",
            "ne":"🔊 AI-generated Nepali voice (Piper TTS / OpenSLR, CC BY-SA 4.0)"}[LANG]
def ensure_voice(lang=None):
    path,name=VOICES[lang or LANG]
    if os.path.exists(path): return
    d=os.path.dirname(path); os.makedirs(d,exist_ok=True)
    subprocess.run(f"curl -sfL https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-{name}.tar.gz | tar -xz -C {d}",shell=True,check=True)
def tts(text,out,speaker=None,lang=None):
    lang=lang or LANG; ensure_voice(lang); path=VOICES[lang][0]
    if speaker is None: speaker=int(os.environ.get("NIP_EN_SPEAKER","0")) if lang=="en" else 0
    ls="1.0" if lang=="en" else "1.05"
    subprocess.run(["python3","-m","piper","-m",path,"-s",str(speaker),"--length-scale",ls,"--sentence-silence","0.25","-f",out],input=text.encode(),check=True,capture_output=True)
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",out]).decode())
def build_audio(total,segments,out,music=True):
    """segments: list of (start_seconds, wav_path). Mix narration over a soft original pad."""
    args=["ffmpeg","-y","-loglevel","error"]
    inputs=[]; filt=[]; labels=[]
    if music:
        # Original pad: A-minor-ish chord of sines, slow tremolo, low volume.
        pad=("sine=f=220:d={t}[a];sine=f=261.63:d={t}[b];sine=f=329.63:d={t}[c];sine=f=110:d={t}[d];"
             "[a][b][c][d]amix=inputs=4,tremolo=f=0.2:d=0.4,lowpass=f=1200,volume=0.35,afade=t=in:d=2,afade=t=out:st={fo}:d=2[m]").format(t=total,fo=max(total-2,0))
        filt.append(pad); labels.append("[m]")
    for i,(st,p) in enumerate(segments):
        args+=["-i",p]; ms=int(st*1000)
        filt.append(f"[{i}:a]aresample=44100,adelay={ms}|{ms},apad=whole_dur={total}[s{i}]"); labels.append(f"[s{i}]")
    filt.append("".join(labels)+f"amix=inputs={len(labels)}:normalize=0,atrim=0:{total},aformat=channel_layouts=stereo:sample_rates=44100[out]")
    args+=["-filter_complex",";".join(filt),"-map","[out]","-c:a","aac","-b:a","160k",out]
    subprocess.run(args,check=True)
