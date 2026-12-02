---
title: What Is Post-Quantum Cryptography?
description: Quantum computers threaten today's encryption. So what's the fix?
date: 2026-12-02
updated: 2026-12-02
tags:
  - security
  - cryptography
  - post-quantum
draft: false
sources:
  - title: NIST Releases First 3 Finalized Post-Quantum Encryption Standards
    author: NIST
    url: https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards
  - title: NIST Selects HQC as Fifth Algorithm for Post-Quantum Encryption
    author: NIST
    url: https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption
  - title: Post-Quantum Cryptography project
    author: NIST CSRC
    url: https://csrc.nist.gov/projects/post-quantum-cryptography
    note: links to FIPS 203, 204, 205 and IR 8547
  - title: Post-quantum cryptography
    author: Cloudflare
    url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/
---

## What's the problem?

The encryption we use every day on the internet (HTTPS, VPNs and digital signatures) relies largely on RSA and elliptic curve cryptography (ECC). These algorithms hold up well against classical computers. A large enough quantum computer, however, could break both of them using Shor's algorithm.

No such quantum computer exists yet. But attackers can collect encrypted data today and wait to decrypt it later. This is called a "harvest now, decrypt later" attack. For data that has to stay secret for many years, the threat starts today.

## What is post-quantum cryptography?

Post-quantum cryptography (PQC) refers to algorithms designed to resist both classical and quantum computers. One important point: you don't need a quantum computer to use PQC. These algorithms run on today's computers, phones and servers. They simply rely on different mathematical problems that quantum computers can't easily solve either.

## The algorithms NIST selected

The US National Institute of Standards and Technology (NIST) has been running this process for years. On 13 August 2024, it published the final versions of the first three post-quantum standards:

- **ML-KEM (FIPS 203):** For key exchange. Formerly known as Kyber. It lets two parties establish a shared secret key securely.
- **ML-DSA (FIPS 204):** The main standard for digital signatures. Formerly known as Dilithium.
- **SLH-DSA (FIPS 205):** A hash-based signature algorithm that serves as a backup.

Two more algorithms are on the way:

- **FN-DSA (FIPS 206):** Based on Falcon. It produces the smallest signatures among NIST's signature standards, roughly 3-4 times smaller than ML-DSA at the same security level. Its final version hasn't been published yet.
- **HQC:** Selected in March 2025 as a backup for ML-KEM. Because it relies on different mathematics, that difference could matter if a weakness is ever found in ML-KEM.

## What math are they based on?

ML-KEM and ML-DSA are based on "lattice" problems. Roughly, think of it as finding the nearest grid point to a noisy point in a multi-dimensional grid. When there are hundreds of dimensions, this becomes very hard for both classical and quantum computers. SLH-DSA relies only on the security of hash functions, while HQC is based on error-correcting codes.

## What about symmetric ciphers like AES?

Symmetric encryption is much less affected. With a long enough key, AES-256 is considered quantum-resistant, and there are no plans to replace these algorithms for now. What really has to change are public-key systems like RSA and ECC.

## The transition has already begun

Major browsers and infrastructure providers like Cloudflare already support "hybrid" key exchange in TLS, which combines a classical algorithm with ML-KEM. So while you're reading this post, your connection is most likely partly post-quantum protected.

The timeline is clear now, too. On 27 October 2026, NIST published the final version of IR 8547. According to it, all approved quantum-vulnerable public-key algorithms will be deprecated after 2030 and disallowed after 2035, regardless of key size.

## Challenges

The cost of PQC is size. Post-quantum keys and signatures are much larger than RSA or ECC ones. For example, ML-DSA-65 signatures are about 3.3 kilobytes. This can strain certificate chains, IoT devices and low-bandwidth systems. The algorithms are also new, so implementations need care against bugs and side-channel attacks.

## What should you do?

- Make an inventory of the cryptography your systems use.
- Keep your libraries up to date; tools like OpenSSL have started adding ML-KEM support.
- Enable hybrid TLS wherever possible.
- Design your cryptography so it can be swapped out easily ("crypto agility").

## Conclusion

Post-quantum cryptography isn't a far-off concern; the transition is happening today. We don't know when quantum computers will arrive, but we don't have to wait to be prepared.
