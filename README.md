# makefun-x-reposts-02 — X reposts entry

Entry for make.fun's bounty **"Get the most reposts and likes on make.fun's newest X posts"** ($500, top 50 share).

## The entry

Posts of my own on X, all from one public account (**@Coffi789**), each a quote of, or a direct reply to, a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai) — from the pool floor post https://x.com/makefunai/status/2125053632605196760 onward. Each post's own words carry `make.fun` and my play code `makefun-hillside-berry-yam`.

Score: 2 points per repost, 2 per quote, 1 per like on all my posts, added up. Top 50 share $500 (1st $100, 2nd $60, 3rd $30, 4th–10th $10, 11th–50th $6). Deadline: 28 Nov 2026, 14:30 WIB.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to `/output/POSTS.json`. That is all it does — the posts are the entry, and nothing the program writes is scored.

Run it locally:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## The posts

`POSTS.json` lists my posts' addresses (up to 15, one per make.fun pool post). It is replaced with the real addresses before submitting.
