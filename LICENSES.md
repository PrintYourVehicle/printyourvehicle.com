# Licenses

This repository mixes several kinds of material. Each has its own terms.

| Material                                                                | License                                                                   |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Source code (`src/`, `scripts/`, config files)                          | [GNU AGPL-3.0-only](LICENSE), plus attribution notice in [NOTICE](NOTICE) |
| 3D models, gallery images and research content published on the site    | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)     |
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

## Models, images and research content

Models, gallery images and the research write-ups are shared under CC BY-NC-SA 4.0, the same
terms the site shows on its model pages, in `static/llms.txt` and in `/api/models.json`.
Use is non-commercial, with attribution, and derivatives must use the same license.

The model files and gallery images are stored in an R2 bucket, not in this repository.
Only the catalog (`src/lib/assets/data/cars_merged.json`) is in git, and it lists object keys, not files.

### Third-party rights and game-extracted meshes

Many meshes are extracted from video games or modeled after real vehicles for research use.
The CC BY-NC-SA 4.0 license applies only to whatever rights the project and its contributors hold.
It does not grant rights to vehicle designs, manufacturer trademarks, or game assets.
Those remain the property of their owners. Print Your Vehicle is an independent, non-commercial
research and community project and is not affiliated with or endorsed by any vehicle manufacturer,
game developer or publisher. This matches the disclaimer in the site footer and the research use
notice shown before a mesh download.

Rights holders can request removal by opening an issue in this repository, or by using the
contact address in the site footer if one is configured.

## Audio

The audio files in `src/lib/assets/sfx` are copyright of the project owner, who has confirmed
ownership. They are provided for use on this website and are released with the rest of the
site content under CC BY-NC-SA 4.0. For other uses, ask first.

## Name and logos

The name "Print Your Vehicle", "PYV" and the logos are excluded from the code license. You may
use them to refer to this project accurately. If you deploy a fork, use your own name and
logo so visitors are not misled about who runs the site.
