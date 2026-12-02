---
n: 7
slug: ai-and-cryptography-in-2026
title: "AI and cryptography in 2026: what is proven and what is rumor"
summary: The year's timeline, with the status of each story: confirmed, announced, rumor.
updated: 2026-12-02
facts_until: 2026-12-01
---

In 2026 AI started to move cryptography for real, and headlines mix what was proven with what is rumor. The pattern of the year is erosion of margins, not collapse: asymptotic gains, attacks on candidates outside the standards and on reduced versions. As of 1 Dec 2026, nothing published breaks RSA-2048, elliptic curves, ML-KEM or ML-DSA at the sizes in use.

## The timeline

| Date | What happened | Status |
| --- | --- | --- |
| 1 Dec 2026 | [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/) says the research is theoretical, that breaking the smallest ML-DSA would cost more than 2^1000 operations, and that 73% of human traffic on its network is already post-quantum | Confirmed |
| 30 Nov 2026 | Anthropic publishes the four papers; the [CIRG](https://cirg.org/statements/1/) and [Scott Aaronson](https://scottaaronson.blog/?p=10405) evaluate them | Confirmed |
| Late Nov 2026 | A claim circulates that AI broke RSA-2048, echoed by Elon Musk; Germany's BSI checks and no lab presents proof ([ANTI/HYPE](https://antihype.com.br/historias/ia-contra-a-criptografia-rsa/)) | Rumor |
| 26 Nov 2026 | The Bank of England's Financial Stability Report cites frontier AI exploiting cryptographic flaws; Andrew Bailey does not confirm the rumors ([FinanceInTime](https://financeintime.com/news/2026/11/27/bank-of-england-puts-ai-next-to-quantum-computing-as-a-threat-to-bank-encryption)) | Reported |
| 6 Nov 2026 | Google DeepMind agents find shortcuts against legacy RSA-1024; the measured gain was 3.5 times, on a key already broken ([Interesting Engineering](https://interestingengineering.com/ai-robotics/google-deepmind-agents-expose-older-encryption-flaws)) | Confirmed, limited reach |
| 26 Oct 2026 | OpenAI announces it refuted the Exponential Time Hypothesis; an independent analysis indicates a gain only at astronomical sizes ([ForkLog](https://forklog.com/en/openai-says-its-ai-refuted-the-exponential-time-hypothesis/); [arXiv 2611.00517](https://arxiv.org/abs/2611.00517)) | Announced, under review |
| Oct 2026 | Gao, Han and Hu publish subexponential classical algorithms for growing families of Kyber, Dilithium, FrodoKEM, SABER and NTRU parameters; the authors say current parameters do not lose security ([arXiv 2610.11254](https://arxiv.org/abs/2610.11254)) | Preprint |
| 19 Sep 2026 | Classical factoring record with AI help: RSA-896, with Claude; RSA-2048 remains intact ([Crypto Briefing](https://cryptobriefing.com/rsa-896-factored-ai-assistance-public-record/)) | Confirmed |
| 28 and 29 Jul 2026 | Claude Mythos Preview cuts the attack cost on HAWK-256 from about 2^64 to about 2^38, and the HAWK signature leaves the NIST process ([The Hacker News](https://thehackernews.com/2026/07/claude-ai-just-cracked-post-quantum.html)) | Confirmed |

## How to read a headline about AI and cryptography

- **Which algorithm, at what size?** "Broke" often means "reduced the cost" or "broke a reduced version". RSA-896 was factored, and RSA-2048 remains intact.
- **Candidate algorithm or standard?** HAWK was never a final NIST standard. ML-KEM and ML-DSA are.
- **Is there a primary source?** Look for the paper, the repository or the official note. A rumor without proof, like the RSA-2048 one, stays a rumor until someone publishes the result.
- **Is there a date and a status?** A preprint and an announcement have not yet been through third-party review.

## What it does not mean

It does not mean AI "broke cryptography". It means security margins now shrink in months, not decades. That is why cryptographic agility, the ability to swap algorithms quickly, is a requirement of any serious product.

## Sources

- [Cloudflare, "PQ is still safe"](https://blog.cloudflare.com/pq-is-still-safe/)
- [CIRG](https://cirg.org/statements/1/)
- [ANTI/HYPE, AI against RSA cryptography](https://antihype.com.br/historias/ia-contra-a-criptografia-rsa/)
- [FinanceInTime, Bank of England](https://financeintime.com/news/2026/11/27/bank-of-england-puts-ai-next-to-quantum-computing-as-a-threat-to-bank-encryption)
- [Interesting Engineering, Google DeepMind and RSA-1024](https://interestingengineering.com/ai-robotics/google-deepmind-agents-expose-older-encryption-flaws)
- [ForkLog, OpenAI and the Exponential Time Hypothesis](https://forklog.com/en/openai-says-its-ai-refuted-the-exponential-time-hypothesis/)
- [arXiv 2611.00517](https://arxiv.org/abs/2611.00517)
- [arXiv 2610.11254, Gao, Han and Hu](https://arxiv.org/abs/2610.11254)
- [Crypto Briefing, RSA-896](https://cryptobriefing.com/rsa-896-factored-ai-assistance-public-record/)
- [The Hacker News, HAWK-256](https://thehackernews.com/2026/07/claude-ai-just-cracked-post-quantum.html)
