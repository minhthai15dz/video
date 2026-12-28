import difflib
import re
import unicodedata
import numpy as np
from scipy.signal import resample_poly


def can_phu_de(audio, loi, sr):
    from faster_whisper import WhisperModel
    import os
    model = WhisperModel(os.environ.get('WHISPER', 'small'), device='cpu', compute_type='int8')
    result = []
    norm = lambda s: re.sub(r'[^\w]', '', unicodedata.normalize('NFC', s).lower())
    for sound, line in zip(audio, loi):
        original = line['hien'].split()
        if not original:
            result.append(None)
            continue
        segments, _ = model.transcribe(resample_poly(sound, 16000, sr).astype(np.float32),
                                       language='vi', beam_size=3, word_timestamps=True)
        words = [w for segment in segments for w in (segment.words or [])]
        match = difflib.SequenceMatcher(None, [norm(w) for w in original], [norm(w.word) for w in words], autojunk=False)
        mapped = {}
        for a, b, size in match.get_matching_blocks():
            for k in range(size):
                mapped[a+k] = words[b+k]
        if len(mapped) / len(original) < .75:
            result.append(None)
            continue
        groups = []
        for start in range(0, len(original), 7):
            stop = min(start+7, len(original))
            found = [mapped[k] for k in range(start, stop) if k in mapped]
            if not found:
                groups = []
                break
            groups.append({'t0': max(0, found[0].start), 't1': min(len(sound)/sr, found[-1].end),
                           's': ' '.join(original[start:stop]), 'noi': not line.get('ke')})
        result.append(groups or None)
    return result

