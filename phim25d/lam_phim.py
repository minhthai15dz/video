import os
import sys
import json
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'anime'))
import lam_phim as engine

open_engine = engine.mo
def open25(p):
    browser, page, errors = open_engine(p)
    page.goto('file://' + os.path.join(os.path.dirname(os.path.abspath(__file__)), 'phim.html'))
    page.evaluate('san()')
    return browser, page, errors
engine.mo = open25

def finish(tam, out):
    result = engine.ghep(tam, out)
    result.update(loai='phim25d', renderer='WebGL 2.5D')
    return result

if __name__ == '__main__':
    args = sys.argv[1:]
    try:
        if args[0] == '--giong':
            engine.giong(json.load(open(args[1], encoding='utf-8')), args[2])
        elif args[0] == '--phan':
            engine.phan(args[1], int(args[2]))
        elif args[0] == '--ghep':
            engine.ghi(args[2], finish(args[1], args[2]))
        else:
            job = json.load(open(args[0], encoding='utf-8'))
            out = args[1]
            tam = os.path.join(out, '_tam')
            for index in range(engine.giong(job, tam)):
                engine.phan(tam, index)
            engine.ghi(out, finish(tam, out))
    except Exception as error:
        engine.ghi(args[2] if args[0].startswith('--') else args[1], engine.loi_(error))
        raise

