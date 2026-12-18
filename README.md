# log-secret-redactor

[![make.fun bounty](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![make.fun rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/denidexler/log-secret-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![make.fun reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/denidexler/log-secret-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Entry for the make.fun bounty [Fastest Log Secret Redactor: Mask PII & Keys](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f).

## How it works

`main.ts` reads every `.in` file from the input directory (`MAKEFUN_INPUT_DIR`, default `/input`), masks secret keys as `[KEY]`, email addresses as `[EMAIL]`, and card numbers as `[CARD]`, then writes each result to the matching `.out` file in the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). Cheap `includes` guards skip the key and email passes when their trigger characters are absent, keeping the common path fast.

## License

MIT — see [LICENSE](LICENSE).
