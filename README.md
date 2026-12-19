# Fusion One website

Live at https://begawansemar7-pixel.github.io/fusion-one/

Landing page for Fusion One, a self-hosted software delivery platform where people confirm the spec and accept the result, and teams of AI agents carry each requirement through a fixed pipeline with quality gates.

Based on the structure of the [AutoWonder Community](https://github.com/aliyun/alibabacloud-autowonder) website (MIT).

## Run locally

Static files, no build step:

```sh
python3 -m http.server 8765
```

Then open http://localhost:8765.

## Configure

Repository, docs, releases and issues links live in the `LINKS` object at the top of `main.js`.
