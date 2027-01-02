# Licenses

This repository mixes several kinds of material. Each has its own terms.

| Material                                                                | License                                                                   |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Source code (`src/`, `scripts/`, config files)                          | [GNU AGPL-3.0-only](LICENSE), plus attribution notice in [NOTICE](NOTICE) |
| 3D models, guides, gallery images and research published on the site    | Print Your Vehicle License, free for personal use, see below              |
| Audio in `src/lib/assets/sfx`                                           | Owned by the project owner, see "Audio"                                   |
| The "Print Your Vehicle" name and logos (`PYV-*.png`, favicons, og art) | Not covered by the code license, see "Name and logos"                     |

## Code

Copyright (C) 2026 PrintYourVehicle.com (https://github.com/PrintYourVehicle)

The source code is licensed under the GNU Affero General Public License v3.0 only
(AGPL-3.0-only). See [LICENSE](LICENSE). Modified versions, including ones run as a network
service, must be made available under the same license.

Under AGPL section 7(b), forks, modified versions and deployments must keep the attribution
notice in [NOTICE](NOTICE) and credit PrintYourVehicle.com, with a link to
https://printyourvehicle.com or https://github.com/PrintYourVehicle.

## Models, images, guides and research

These are covered by the Print Your Vehicle License. The full text is the page `/license` on the site
(`src/routes/license/+page.svelte`). In short:

- **Free for individuals.** Download, print, build and modify the files for your own personal use, always at no cost.
- **Permission first for everyone else.** Other websites, directories and businesses need permission from
  Print Your Vehicle, or a partnership with us, before they host, list, sell or share these files or use the
  Print Your Vehicle (PYV) name, logo, models or other work.

Copies that were shared before under CC BY-NC-SA 4.0 keep that license for the people who have them.

The model files and gallery images are stored in an R2 bucket, not in this repository.
Only the catalog (`src/lib/assets/data/cars_merged.json`) is in git, and it lists object keys, not files.

### Third-party rights

The license covers only the rights that the project and its contributors hold. Vehicle designs, car names, badges,
trademarks and any other third-party material in the files belong to their owners. Print Your Vehicle is
not affiliated with or endorsed by any vehicle manufacturer.

Rights holders can request removal by opening an issue in this repository, or by using the
contact address in the site footer if one is configured.

## Audio

The audio files in `src/lib/assets/sfx` are copyright of the project owner, who has confirmed
ownership. They are provided for use on this website. For other uses, ask first.

## Name and logos

The name "Print Your Vehicle", "PYV" and the logos are excluded from the code license. Linking to us and naming us
accurately is fine. Any other use needs permission or a partnership. If you deploy a fork, use your own name and
logo so visitors are not misled about who runs the site.
