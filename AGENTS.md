# Before each commit

When preparing a commit or suggesting a commit message, check who contributed
to the staged changes. If Redoan001 co-authored the change, include this line
at the end of the commit message, with a blank line before it.

```text
Co-authored-by: Redoan001 <designcrowed101@gmail.com>
```

For a shared change, use two `-m` arguments to create the blank line automatically.
Replace the example subject with a summary of the staged changes.

```bash
git commit -m "Describe the change" -m "Co-authored-by: Redoan001 <designcrowed101@gmail.com>"
```
