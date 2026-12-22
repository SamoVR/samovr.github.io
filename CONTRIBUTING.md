# Working on this project

Read this before changing anything here.

## Documentation

- Everything in the docs, the changelog and on the website must be true for the current version. Check it against the code, and change the docs in the same commit as the behaviour they describe.
- Numbers, dates, links and version names are checked too, not only the text around them.
- Write plainly, for the person who will read it. Say what the software does. How a text or a piece of code was made does not belong in it.

## Commits

- The author and the committer are always the owner, SamoVR. Check `git config user.name` and `git config user.email` first, in every new clone.
- One change per commit, with a short message that says what changed.
- The message ends there: no co-author lines, no footers or links added by tools. The same goes for pull requests, release notes and comments.
- Work goes straight to `main`. A branch made along the way gets a plain name that says what it is for, and is deleted once it is merged.

## Before pushing

```
git log origin/main..HEAD --format="%an <%ae> | %cn <%ce>%n%B"
```

Every line should name the owner, and every message should be only about the change.
