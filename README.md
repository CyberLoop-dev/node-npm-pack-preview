<div align="center">

![Header](https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:0f766e&height=170&section=header&text=npm%20Pack%20Preview&fontSize=34&fontColor=ffffff&animation=twinkling)

[![Typing](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=19&pause=1000&color=14B8A6&center=true&vCenter=true&width=650&lines=Small+tool%2C+clear+insight;Local-first+%E2%80%A2+Beginner-friendly)](https://git.io/typing-svg)

![License](https://img.shields.io/github/license/CyberLoop-dev/node-npm-pack-preview)
![Language](https://img.shields.io/github/languages/top/CyberLoop-dev/node-npm-pack-preview)
![Stars](https://img.shields.io/github/stars/CyberLoop-dev/node-npm-pack-preview)
![Last commit](https://img.shields.io/github/last-commit/CyberLoop-dev/node-npm-pack-preview)

![Project mark](assets/mark.svg)

</div>

## 📖 Overview

A small Node.js CLI that asks npm for a package manifest using `npm pack --dry-run --json --ignore-scripts`, then lists included files and their combined unpacked size. It never publishes and does not create a tarball.

## ✨ Features

- 📦 Show the files npm would include in a package
- 📏 Calculate the combined unpacked file size
- 🛡️ Pass --dry-run and --ignore-scripts to npm
- 🚫 Never publish or create a package archive
- 🧾 Print a concise, copyable manifest

## 🖥️ Demo

No hosted demo is claimed. Run the project locally using the steps below.

## 🚀 Quick Start

```bash
node index.js /path/to/package
# Or install the command in this project:
npm link
npm-pack-preview .
```

## 🧰 Tech Stack

Node.js 18+ and the npm CLI already installed with Node.js; no third-party runtime dependencies.

## 🗂️ Folder Structure

```text
node-npm-pack-preview/
├── index.js
├── package.json
├── test/basic.test.js
├── assets/mark.svg
├── .gitignore
├── LICENSE
└── README.md
```

## 🗺️ Roadmap

- [ ] Add more edge-case examples
- [ ] Improve machine-readable output and documentation
- [ ] Expand the automated test fixtures

## 🤝 Contributing

Issues and pull requests are welcome. Keep changes focused, document behavior, and add a regression test for each bug fix.

## 📄 License

Released under the [MIT License](LICENSE).

<div align="center">

![Footer](https://capsule-render.vercel.app/api?type=waving&color=0:0f766e,100:111827&height=110&section=footer&animation=twinkling)

</div>
