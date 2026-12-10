# Contributing

1. Pick the category folder under `components/` (or propose a new one).
2. Add `components/<category>/<your-component>/` with the component file(s) and a `demo.tsx` that default-exports a working example.
3. Run `npm run dev` and check it at http://localhost:5199.
4. Run `npm run screenshots <your-component>` to create `preview.png`, then `python3 scripts/readmes.py` to generate its README.
5. If you adapt code from another project, it must be under an OSI-approved license. Keep its copyright, add it to `THIRD_PARTY_NOTICES.md` and put the license text in `licenses/`.
6. Run `npm run build` (typecheck + build) before opening a pull request.
