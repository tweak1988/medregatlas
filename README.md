# MedReg Atlas — integrated Russian-hosted review edition

Three languages: EN, RU, simplified Chinese. Static content and same-origin PHP enquiry endpoint. Technical foundation: 6d06f3399649969b12383333128dcb8be3312ba8. Editorial source: bf760fc3fa5fc55bc1da695b718115daf5dea629. Both original branches preserved. No public deployment authorised.

## Preview
Python 3.9+ (standard library):

```sh
python3 scripts/check.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```
The Python server is static only; it does NOT execute PHP and must never be exposed publicly. For a PHP local test use PHP 8.2+ and `php -S 127.0.0.1:8000 -t site`; missing config must return 503 without collecting data. Enabled-path tests require a controlled HTTPS test host and a local test DB. Do not upload the repository as a whole; deploy only site/ after review. See docs/TIMEWEB-DEPLOYMENT.md and docs/RELEASE-GATE.md.
