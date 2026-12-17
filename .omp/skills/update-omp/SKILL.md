---
name: update-omp
description: Use when OMP has just been updated with `omp update` and omp-funes-bridge, Funes and Actomasto need to match the new version, or when an earlier update of that stack was interrupted and needs finishing.
---

# Update the local stack for a new OMP release

Bring the bridge, Funes and Actomasto up to the installed OMP version, switch the local install to them, and leave `main` current in all three repos.

| Part | Where |
|---|---|
| OMP | `~/.bun/bin/omp`, the stock release binary |
| omp-funes-bridge | `~/code/vibes/omp-funes-bridge` |
| Actomasto | `~/code/vibes/actomasto` |
| Funes | `~/code/forks/funes`, installed under `~/.local/lib/funes-source/<sha>/` |
| Live config | `~/.omp/agent`, `~/.config`, `~/.config/systemd/user` |

## Limits

- Leave OMP itself alone: do not replace `~/.bun/bin/omp`, and do not build, install or modify the oh-my-pi fork.
- `actomasto.service`, both `actomasto-briefing-*` timers and `funes-source-refresh.timer` are paused on purpose. Keep them stopped and disabled.
- Do not deploy release artifacts to Hugging Face.
- Never delete anything the running installation still uses. **Actomasto runs from the `.venv` inside its update worktree**, so that worktree is part of the installation.

## Steps

Keep these as a todo list. The update is finished when all eight are done.

1. **Check the start.** Run `omp --version`. In all three repos, `main` should be clean and match `origin/main`. If work from an interrupted update exists, continue it instead of starting over.
2. **Branch.** Create `update-stable<version without dots>` from `main` in each repo, in a worktree under `.worktrees/`.
3. **Update.** Make Funes, the bridge and Actomasto work with the installed OMP version, and pin the bridge to that version. Record the result in `verification/`, `SPEC.md` and the Actomasto README, as previous updates did.
4. **Test, commit and push** the update branches.
5. **Switch the local install.** Point the configs and unit files at the new builds. Run one manual source refresh to check them.
6. **Merge to `main`, every time.** In omp-funes-bridge, Actomasto and Funes, merge the update branch into `main` with a regular merge, not a squash. Run the tests on `main`, then push it. If the merge was a fast-forward, `main` is the commit you already tested, so the tests can be skipped. Never push a tag or start the Release workflow in Funes: those publish a release. If a merge conflicts, or `main` has changes you did not expect, stop and ask.
7. **Clean up**, once the new install is verified:
   - Run `cargo clean` in the Funes repo.
   - Search the live config for references, then delete the Funes builds in `~/.local/lib/funes-source` that nothing references. Keep the `refresh-actomasto` script.
   - Remove the build directories and worktrees made for this update, except the worktree Actomasto now runs from.
   - Remove the Actomasto worktree this update replaced, if nothing references it, it is clean, and its branch is merged.
8. **Report** the versions, the test results, the pushed `main` commit in all three repos, what you deleted, and anything left undone.
