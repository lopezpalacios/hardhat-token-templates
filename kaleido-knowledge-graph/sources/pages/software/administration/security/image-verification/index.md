---
title: "Image verification"
source: https://docs.kaleido.io/software/administration/security/image-verification
scraped_at: 2026-07-24T12:51:53.484Z
---

# Image verification

Kaleido signs every container image with [Cosign](https://docs.sigstore.dev/cosign/) and records the signatures on the [Rekor transparency log](https://docs.sigstore.dev/rekor/overview/), so your cluster can refuse to run anything other than what Kaleido published. The [mirroring procedure](../../accessing-software/index.md) already verifies each image as it is copied; this page covers securing the cluster itself — auditing your mirror in bulk, and enforcing signatures at admission so unsigned or tampered images never run.

> Signing keys are published at [https://keys.kaleido.io/](https://keys.kaleido.io/), where `latest.pem` always points to the current key. Keys rotate periodically; older images may be signed with a previous dated key from the same page.

## Verify the mirror in bulk[​](./index.md#verify-the-mirror-in-bulk "Direct link to Verify the mirror in bulk")

Using the image lists produced when [extracting the image list](../../accessing-software/index.md#extract-the-image-list), verify every mirrored image against your own registry:

```
KEY=https://keys.kaleido.io/latest.pemcat platform_images.txt environment_images.txt | while read image; do  [ -z "$image" ] && continue  cosign verify --key "$KEY" "${TARGET_REGISTRY}/${image}" >/dev/null \    && echo "Verified ${image}" \    || echo "FAILED ${image}"done
```

This requires the Cosign signatures to be present in your registry — mirror with `cosign copy` as described in [Mirror the images](../../accessing-software/index.md#mirror-the-images). If you mirrored images without their signatures, run the same loop against `${SOURCE_REGISTRY}` instead to audit what was copied.

## Enforce signatures at admission[​](./index.md#enforce-signatures-at-admission "Direct link to Enforce signatures at admission")

Verifying at mirror time leaves a gap: anything pushed to your registry afterwards — or any workload pointed at a different image — runs unchecked. For continuous enforcement, [Kyverno](https://kyverno.io/) can verify image signatures as Pods are admitted, so the cluster rejects unsigned images no matter how they arrive:

```
apiVersion: kyverno.io/v1kind: ClusterPolicymetadata:  name: check-kaleido-imagesspec:  validationFailureAction: Enforce  background: false  rules:    - name: check-image      match:        any:          - resources:              kinds:                - Pod      verifyImages:        - imageReferences:            - "<your-registry-url>/*"          attestors:            - count: 1              entries:                - keys:                    publicKeys: |-                      -----BEGIN PUBLIC KEY-----                      MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAkzBmVTr9bCdYNlIVeYbm                      Uw9mxDVSFuN1uVJaIGzd32/Oz8NZ/ZCr2T62YOaXos7aavrNuL8g5BqNJf+Qy5WH                      du0Rf2qyzEhuxp5IW9BuyW8CtJX4hJNiYu383kkYHpZ47KBY2mdm3S/r324vvwTj                      JZ84VZ0d2Q6JFnnoWPz0eyVtOIQtoGbosB2huSF7PUF/mTczggvyqOfLq1byJrTv                      HCmWiszCvfCcCAafsuQw5+W+B4rSujCgxMpIZIRRNs4g1A0IZYGDRvrjFwHnZv+3                      gKu79T/Bqopmi66FU5bYtLRdu4PVlE3yBdwfQssDXFlg5dlkSzK4a/xui+aV76bs                      lyhnshup/f/zhUxP1c5B27ZFZ+NEMYMJ6fpQNgzMAmAxqTLAnWOK9GLwJwWQ4rk3                      6pRCxZjw3cYLjGVMeBOLrnM6aj0yfNAF7H8QE9uPq6dJsoUWKdDImqa1hZpphoaV                      wDYu2DIWciuRR16VIaXzXOquszCDZaIopeGLPpf/tk1PouKrD3iVui4ojnmuKGRm                      yiJQxRWBu1reN3yHseWKOXgrMax2HVUiQRRRlweWZN8zhmJyichF64GW70f6c6GW                      hM/AiGfvI4/FKZWg03GG2nKteF9QuWyxof6V6MVxYW3jBFiwcIMsFtxSZgObKvry                      NUlzTrmi5BB3GvdAifv3CN0CAwEAAQ==                      -----END PUBLIC KEY-----                  rekor:                    url: https://rekor.sigstore.dev
```

Set `imageReferences` to match your registry, and keep `publicKeys` current with [https://keys.kaleido.io/](https://keys.kaleido.io/) — when the signing key rotates, add the new key so newly mirrored images pass verification. This verifies against the [Rekor transparency log](https://docs.sigstore.dev/rekor/overview/); set `rekor.ignoreTlog: true` for air-gapped clusters that cannot reach Rekor.

> Admission-time verification checks signatures against **your** registry, so the signatures must be mirrored alongside the images — use `cosign copy` when [mirroring](../../accessing-software/index.md#mirror-the-images).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Mirror the platform images and their signatures: [Accessing the software](../../accessing-software/index.md).
