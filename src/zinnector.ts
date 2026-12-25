// Generated from the zinnector CLI (https://www.npmjs.com/package/zinnector) by Zinn Digital.
const completionSpec: Fig.Spec = {
  name: "zinnector",
  description: "The Zinn Digital developer CLI",
  options: [
    {
      name: ["-V", "--version"],
      description: "print the version",
    },
    {
      name: "--profile",
      description: "use a named credential profile",
      args: {
        name: "name",
      },
    },
  ],
  subcommands: [
    {
      name: "new",
      description: "scaffold a WordPress project you can run immediately",
      args: {
        name: "name",
        isOptional: true,
      },
      options: [
        {
          name: ["-t", "--template"],
          description: "one of: site, plugin, theme",
          args: {
            name: "kind",
          },
        },
        {
          name: "--php",
          description: "PHP version to develop against",
          args: {
            name: "version",
          },
        },
        {
          name: "--wp",
          description: "WordPress version for the local runtime",
          args: {
            name: "version",
          },
        },
        {
          name: "--runtime",
          description: "playground or docker",
          args: {
            name: "name",
          },
        },
        {
          name: "--here",
          description:
            "scaffold into the current directory instead of a new one",
        },
      ],
    },
    {
      name: "dev",
      description: "run this project locally — no Docker required",
      options: [
        {
          name: "--php",
          description:
            "PHP version to run (5.2–8.5 on playground, 7.4–8.5 on docker)",
          args: {
            name: "version",
          },
        },
        {
          name: "--wp",
          description: "WordPress version",
          args: {
            name: "version",
          },
        },
        {
          name: ["-p", "--port"],
          description: "port to serve on",
          args: {
            name: "port",
          },
        },
        {
          name: "--runtime",
          description: "playground (default) or docker",
          args: {
            name: "name",
          },
        },
        {
          name: "--login",
          description: "log in as admin automatically",
        },
        {
          name: "--no-login",
          description: "do not log in automatically",
        },
        {
          name: "--once",
          description: "boot, report what is running, then stop",
        },
        {
          name: "--yes",
          description: "install the local runtime without asking",
        },
        {
          name: "--reset-runtime",
          description: "delete the installed runtime and install it again",
        },
        {
          name: ["-v", "--verbose"],
          description: "show the runtime's own output",
        },
      ],
    },
    {
      name: "login",
      description:
        "sign in — with your own account in the browser, or with an API key",
      options: [
        {
          name: "--profile",
          description: "store under a named profile (default: default)",
          args: {
            name: "name",
          },
        },
        {
          name: "--api",
          description: "API base URL",
          args: {
            name: "url",
          },
        },
        {
          name: "--api-key",
          description:
            "paste a per-organisation API key instead of signing in as yourself",
        },
        {
          name: "--issuer",
          description: "the sign-in service",
          args: {
            name: "url",
          },
        },
        {
          name: "--no-browser",
          description:
            "print the sign-in link without trying to open a browser",
        },
      ],
    },
    {
      name: "logout",
      description: "forget a stored sign-in",
      options: [
        {
          name: "--profile",
          description: "which profile to forget (default: default)",
          args: {
            name: "name",
          },
        },
      ],
    },
    {
      name: "whoami",
      description: "show who this CLI is signed in as, and what it can reach",
      options: [
        {
          name: "--profile",
          description: "use a named profile",
          args: {
            name: "name",
          },
        },
        {
          name: "--scopes",
          description: "list the permissions an API key carries",
        },
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "sites",
      description: "list the sites this key can see",
      options: [
        {
          name: "--json",
          description: "machine-readable output",
        },
        {
          name: "--status",
          description: "only sites in this status",
          args: {
            name: "status",
          },
        },
      ],
      subcommands: [
        {
          name: "servers",
          description: "list the cloud servers this key can see",
          options: [
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
      ],
    },
    {
      name: "status",
      description: "everything the platform knows about one site",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "share",
      description:
        "give one person access to ONE site — a developer, a designer, a client",
      args: [
        {
          name: "site",
        },
        {
          name: "email",
        },
      ],
      options: [
        {
          name: "--role",
          description: "what they may do: viewer, editor, manager",
          args: {
            name: "role",
          },
        },
        {
          name: "--reason",
          description:
            "why they need it — kept with the grant for the audit trail",
          args: {
            name: "text",
          },
        },
        {
          name: "--until",
          description:
            "when access ends on its own (YYYY-MM-DD); omit for until-revoked",
          args: {
            name: "date",
          },
        },
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "collaborators",
      description:
        "who has been given access to a site, and whether they have accepted",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "unshare",
      description:
        "take a person's access to a site back — by email or grant id",
      args: [
        {
          name: "site",
        },
        {
          name: "who",
        },
      ],
      options: [
        {
          name: "--yes",
          description: "do not ask",
        },
      ],
    },
    {
      name: "invitations",
      description: "the invitations waiting for you, and accept one",
      subcommands: [
        {
          name: "list",
          description:
            "invitations addressed to the account you are signed in as",
          options: [
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "accept",
          description:
            "accept an invitation — the site is yours the moment this returns",
          args: {
            name: "id",
          },
        },
      ],
    },
    {
      name: "link",
      description:
        "point this project at a hosting slot (and connect its repository)",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: "--repo",
          description: "connect this repository to the site on the platform",
          args: {
            name: "owner/name",
          },
        },
        {
          name: "--provider",
          description:
            "the connected account to deploy through: github_app, github or gitlab (default: the one your organisation has connected)",
          args: {
            name: "name",
          },
        },
        {
          name: "--branch",
          description: "branch a push deploys from",
          args: {
            name: "name",
          },
        },
        {
          name: "--no-repo",
          description: "only write zinnector.json; do not touch the platform",
        },
      ],
    },
    {
      name: "pull",
      description:
        "pull a hosted site's files into this project for local dev — and re-run to re-sync",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: "--via",
          description: "auto (default), git, or backup",
          args: {
            name: "seam",
          },
        },
        {
          name: "--fresh",
          description:
            "take a new backup rather than using the latest one (spends an on-demand slot)",
        },
        {
          name: "--max-age",
          description: "accept the latest backup if it is younger than this",
          args: {
            name: "hours",
          },
        },
        {
          name: "--full",
          description:
            "the whole document root, WordPress core included (default: wp-content only)",
        },
        {
          name: "--no-uploads",
          description: "leave wp-content/uploads (media) behind",
        },
        {
          name: "--no-database",
          description: "leave the site's database behind — take the files only",
        },
        {
          name: "--live-config",
          description:
            "also write wp-config.php — it holds the LIVE database credentials",
        },
        {
          name: "--clean",
          description:
            "empty wp-content before extracting, so deletions on the site are mirrored",
        },
        {
          name: "--dry-run",
          description: "say what would happen and stop",
        },
        {
          name: "--yes",
          description: "do not ask",
        },
      ],
    },
    {
      name: "clone",
      description:
        "make a local project from a hosted site: clone its repository or pull its files",
      args: [
        {
          name: "site",
        },
        {
          name: "dir",
          isOptional: true,
        },
      ],
      options: [
        {
          name: "--via",
          description: "auto (default), git, or backup",
          args: {
            name: "seam",
          },
        },
        {
          name: "--fresh",
          description: "take a new backup rather than using the latest one",
        },
        {
          name: "--full",
          description: "the whole document root, WordPress core included",
        },
        {
          name: "--no-uploads",
          description: "leave wp-content/uploads (media) behind",
        },
        {
          name: "--no-database",
          description: "leave the site's database behind — take the files only",
        },
        {
          name: "--live-config",
          description:
            "also write wp-config.php — it holds the LIVE database credentials",
        },
        {
          name: "--yes",
          description: "do not ask",
        },
      ],
    },
    {
      name: "sync",
      description:
        "two-way sync between a site's live files and its repository",
      subcommands: [
        {
          name: "status",
          description: "where two-way sync stands, and its last runs",
          args: {
            name: "site",
            isOptional: true,
          },
          options: [
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "on",
          description: "turn two-way sync on (pushes nothing by itself)",
          args: {
            name: "site",
            isOptional: true,
          },
          options: [
            {
              name: "--subdir",
              description: "only sync this subdirectory of the site",
              args: {
                name: "path",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "off",
          description: "turn two-way sync off",
          args: {
            name: "site",
            isOptional: true,
          },
          options: [
            {
              name: "--subdir",
              description: "only sync this subdirectory of the site",
              args: {
                name: "path",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "run",
          description: "commit the site's live files to its repository now",
          args: {
            name: "site",
            isOptional: true,
          },
          options: [
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "resolve",
          description: "clear a held sync by choosing which side wins",
          args: {
            name: "site",
            isOptional: true,
          },
          options: [
            {
              name: "--keep",
              description:
                "site (commit the site on top) or repository (discard the site's unsynced changes)",
              args: {
                name: "side",
              },
            },
            {
              name: "--yes",
              description: "do not ask",
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
      ],
    },
    {
      name: "check",
      description:
        "compare this project against the slot you are about to deploy to",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: "--probe",
          description:
            "boot the local runtime and MEASURE its php, rather than trusting zinnector.json",
        },
        {
          name: "--all",
          description: "show passing checks too",
        },
        {
          name: "--strict",
          description: "also fail when something could not be checked",
        },
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "push",
      description: "pre-flight, push your commits, and deploy",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: ["-f", "--force"],
          description: "deploy even when pre-flight has findings",
        },
        {
          name: "--skip-checks",
          description: "do not run pre-flight at all",
        },
        {
          name: "--probe",
          description:
            "measure the local runtime during pre-flight instead of trusting zinnector.json",
        },
        {
          name: "--no-wait",
          description: "trigger the deploy and exit without watching it",
        },
        {
          name: "--no-git",
          description:
            "do not run git push; deploy whatever the platform already has",
        },
        {
          name: "--dry-run",
          description: "do everything except the deploy",
        },
      ],
    },
    {
      name: "deploy",
      description: "redeploy what the platform already has, without pushing",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: "--no-wait",
          description: "trigger and exit",
        },
      ],
    },
    {
      name: "deploys",
      description: "a site's deploy history",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: "--json",
          description: "machine-readable output",
        },
        {
          name: ["-n", "--limit"],
          description: "how many to show",
          args: {
            name: "n",
          },
        },
      ],
    },
    {
      name: "apps",
      description:
        "Zinn® Deploy container apps: create, deploy from git or an image, logs, env, domains, rollback",
      subcommands: [
        {
          name: "list",
          description:
            "list the organisation's apps, their status and live address",
          options: [
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "create",
          description: "create an app (nothing runs until its first deploy)",
          args: {
            name: "name",
          },
          options: [
            {
              name: "--plan",
              description:
                "ctr_free, ctr_512m, ctr_1g, ctr_2g, ctr_4g or ctr_8g",
              args: {
                name: "code",
              },
            },
            {
              name: "--port",
              description: "the port the app listens on",
              args: {
                name: "n",
              },
            },
            {
              name: "--health",
              description: "health-check path, e.g. /healthz",
              args: {
                name: "path",
              },
            },
            {
              name: "--env",
              description: "plain environment variables",
              args: {
                name: "KEY=value",
              },
            },
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "status",
          description: "one app: status, release, address, plan, env names",
          args: {
            name: "app",
          },
          options: [
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "deploy",
          description:
            "deploy a local folder (no git needed), build a public git repository, or deploy an image",
          args: {
            name: "target",
            isOptional: true,
          },
          options: [
            {
              name: "--app",
              description:
                "the app to deploy a folder to (default: .zinn/app.json, else the folder's name)",
              args: {
                name: "app",
              },
            },
            {
              name: "--git",
              description: "a public git repository to build",
              args: {
                name: "url",
              },
            },
            {
              name: "--ref",
              description: "branch, tag or commit to build",
              args: {
                name: "ref",
              },
            },
            {
              name: "--dockerfile",
              description: "Dockerfile path, or zinn:auto to detect the stack",
              args: {
                name: "path",
              },
            },
            {
              name: "--image",
              description: "deploy this image instead of building",
              args: {
                name: "ref",
              },
            },
            {
              name: "--no-wait",
              description: "return once the build is queued",
            },
            {
              name: "--timeout",
              description: "how long to wait",
              args: {
                name: "minutes",
              },
            },
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "builds",
          description: "an app's builds, newest first",
          args: {
            name: "app",
          },
          options: [
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "releases",
          description: "every release of an app, newest first",
          args: {
            name: "app",
          },
          options: [
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "rollback",
          description: "go back to an earlier release (runs as a new release)",
          args: {
            name: "app",
          },
          options: [
            {
              name: "--to",
              description:
                "the release number (default: the one before the live one)",
              args: {
                name: "release",
              },
            },
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
            {
              name: ["-y", "--yes"],
              description: "do not ask",
            },
          ],
        },
        {
          name: "restart",
          description: "restart the running release",
          args: {
            name: "app",
          },
          options: [
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
          ],
        },
        {
          name: "logs",
          description: "the tail of an app's live output, per pod",
          args: {
            name: "app",
          },
          options: [
            {
              name: ["-n", "--lines"],
              description: "how many lines per pod",
              args: {
                name: "n",
              },
            },
            {
              name: "--previous",
              description: "the output of the previous (crashed) container",
            },
            {
              name: ["-f", "--follow"],
              description:
                "keep printing new output as it is written, until Ctrl-C",
            },
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "env",
          description:
            "an app's environment: plain variables and write-only secrets",
          subcommands: [
            {
              name: "list",
              description: "plain variables with values, secrets by name only",
              args: {
                name: "app",
              },
              options: [
                {
                  name: "--org",
                  description: "the organisation (default: the key's own)",
                  args: {
                    name: "id",
                  },
                },
                {
                  name: "--json",
                  description: "machine-readable output",
                },
              ],
            },
            {
              name: "set",
              description:
                "set variables; --secret stores them write-only. The app restarts to pick them up",
              args: [
                {
                  name: "app",
                },
                {
                  name: "pairs",
                  isVariadic: true,
                },
              ],
              options: [
                {
                  name: "--secret",
                  description:
                    "store as secrets (values are never shown again)",
                },
                {
                  name: "--org",
                  description: "the organisation (default: the key's own)",
                  args: {
                    name: "id",
                  },
                },
              ],
            },
            {
              name: "unset",
              description: "remove variables or secrets",
              args: [
                {
                  name: "app",
                },
                {
                  name: "keys",
                  isVariadic: true,
                },
              ],
              options: [
                {
                  name: "--org",
                  description: "the organisation (default: the key's own)",
                  args: {
                    name: "id",
                  },
                },
              ],
            },
          ],
        },
        {
          name: "domains",
          description: "an app's custom domains",
          subcommands: [
            {
              name: "list",
              description: "the app's address and custom domains",
              args: {
                name: "app",
              },
              options: [
                {
                  name: "--org",
                  description: "the organisation (default: the key's own)",
                  args: {
                    name: "id",
                  },
                },
              ],
            },
            {
              name: "add",
              description: "attach a custom domain (paid plans)",
              args: [
                {
                  name: "app",
                },
                {
                  name: "domain",
                },
              ],
              options: [
                {
                  name: "--org",
                  description: "the organisation (default: the key's own)",
                  args: {
                    name: "id",
                  },
                },
              ],
            },
            {
              name: "rm",
              description: "detach a custom domain",
              args: [
                {
                  name: "app",
                },
                {
                  name: "domain",
                },
              ],
              options: [
                {
                  name: "--org",
                  description: "the organisation (default: the key's own)",
                  args: {
                    name: "id",
                  },
                },
              ],
            },
          ],
        },
        {
          name: "previews",
          description:
            "preview apps, one per pull request: list them, turn them on or off",
          subcommands: [
            {
              name: "list",
              description:
                "the app's open pull request previews and their addresses",
              args: {
                name: "app",
              },
              options: [
                {
                  name: "--org",
                  description: "the organisation (default: the key's own)",
                  args: {
                    name: "id",
                  },
                },
                {
                  name: "--json",
                  description: "machine-readable output",
                },
              ],
            },
            {
              name: "on",
              description:
                "build a preview app for every pull request (the default)",
              args: {
                name: "app",
              },
              options: [
                {
                  name: "--org",
                  description: "the organisation (default: the key's own)",
                  args: {
                    name: "id",
                  },
                },
              ],
            },
            {
              name: "off",
              description:
                "stop building previews and remove the open preview apps now",
              args: {
                name: "app",
              },
              options: [
                {
                  name: "--org",
                  description: "the organisation (default: the key's own)",
                  args: {
                    name: "id",
                  },
                },
              ],
            },
          ],
        },
        {
          name: "db",
          description:
            "managed databases for an app: list them, attach one as DATABASE_URL",
          subcommands: [
            {
              name: "list",
              description:
                "the account's managed databases (attach one with: zinnector apps db add)",
              options: [
                {
                  name: "--json",
                  description: "machine-readable output",
                },
              ],
            },
            {
              name: "add",
              description:
                "attach a managed PostgreSQL database: opens it to your apps, stores the connection string as a secret and ships the CA. The app restarts to pick it up",
              args: [
                {
                  name: "app",
                },
                {
                  name: "database",
                  isOptional: true,
                },
              ],
              options: [
                {
                  name: "--as",
                  description: "the secret's name in the app",
                  args: {
                    name: "NAME",
                  },
                },
                {
                  name: "--org",
                  description: "the organisation (default: the key's own)",
                  args: {
                    name: "id",
                  },
                },
                {
                  name: "--json",
                  description: "machine-readable output",
                },
              ],
            },
          ],
        },
        {
          name: "diagnose",
          description:
            "why the newest build or run failed, and the steps to fix it",
          args: {
            name: "app",
          },
          options: [
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "usage",
          description: "this month's metered usage against the plan's limits",
          args: {
            name: "app",
          },
          options: [
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
          ],
        },
        {
          name: "delete",
          description: "delete an app and everything it runs",
          args: {
            name: "app",
          },
          options: [
            {
              name: "--org",
              description: "the organisation (default: the key's own)",
              args: {
                name: "id",
              },
            },
            {
              name: ["-y", "--yes"],
              description: "do not ask",
            },
          ],
        },
      ],
    },
    {
      name: "php",
      description: "show or switch a site's PHP version",
      args: {
        name: "version",
        isOptional: true,
      },
      options: [
        {
          name: ["-s", "--site"],
          description: "site id or domain",
          args: {
            name: "site",
          },
        },
        {
          name: "--list",
          description: "list the versions the platform offers",
        },
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "quota",
      description:
        "disk, files and database usage against what the plan grants",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "db",
      description:
        "database size, and single-use links into phpMyAdmin and the file manager",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "logs",
      description: "tail a site's access and error logs",
      args: {
        name: "site",
        isOptional: true,
      },
      options: [
        {
          name: "--access",
          description: "only the access log",
        },
        {
          name: "--error",
          description: "only the error log",
        },
        {
          name: "--build",
          description: "the build log of the most recent deploy instead",
        },
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "wp",
      description: "run an allow-listed WP-CLI command on a site",
      args: {
        name: "command",
        isOptional: true,
        isVariadic: true,
      },
      options: [
        {
          name: ["-s", "--site"],
          description: "site id or domain",
          args: {
            name: "site",
          },
        },
        {
          name: "--commands",
          description: "list what the platform will run",
        },
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "backup",
      description: "list and take site backups",
      subcommands: [
        {
          name: "list",
          description: "list a site's backups and what its plan grants",
          args: {
            name: "site",
            isOptional: true,
          },
          options: [
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "now",
          description: "take an on-demand backup",
          args: {
            name: "site",
            isOptional: true,
          },
        },
      ],
    },
    {
      name: "domains",
      description: "list the domains this key can see",
      options: [
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "dns",
      description: "read and change DNS records",
      subcommands: [
        {
          name: "list",
          description: "list a domain's DNS records",
          args: {
            name: "domain",
          },
          options: [
            {
              name: "--type",
              description: "only records of this type",
              args: {
                name: "type",
              },
            },
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "add",
          description: "create a DNS record",
          args: [
            {
              name: "domain",
            },
            {
              name: "type",
            },
            {
              name: "name",
            },
            {
              name: "value",
            },
          ],
          options: [
            {
              name: "--ttl",
              description: "time to live",
              args: {
                name: "seconds",
              },
            },
            {
              name: "--priority",
              description: "priority, for MX and SRV",
              args: {
                name: "n",
              },
            },
            {
              name: "--proxied",
              description: "route through the CDN",
            },
            {
              name: ["-y", "--yes"],
              description: "do not ask",
            },
          ],
        },
        {
          name: "rm",
          description: "delete a DNS record",
          args: [
            {
              name: "domain",
            },
            {
              name: "recordId",
            },
          ],
          options: [
            {
              name: ["-y", "--yes"],
              description: "do not ask",
            },
          ],
        },
      ],
    },
    {
      name: "mail",
      description: "list mail services",
      options: [
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
      subcommands: [
        {
          name: "boxes",
          description: "list the mailboxes on a domain",
          args: {
            name: "domain",
          },
          options: [
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
      ],
    },
    {
      name: "bulk",
      description:
        "run one operation across many sites (cache_purge, malware_scan, block_ip)",
      args: {
        name: "operation",
      },
      options: [
        {
          name: "--all",
          description: "every site this key can see",
        },
        {
          name: "--site",
          description: "specific sites, by id or domain",
          args: {
            name: "site",
          },
        },
        {
          name: "--status",
          description: "every site in this status",
          args: {
            name: "status",
          },
        },
        {
          name: ["-y", "--yes"],
          description: "do not ask",
        },
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "ai",
      description:
        "ask the Zinn Digital assistant, with this project as context",
      args: {
        name: "question",
        isVariadic: true,
      },
      options: [
        {
          name: ["-s", "--site"],
          description: "ask about a particular site",
          args: {
            name: "site",
          },
        },
        {
          name: "--org",
          description:
            "the organisation to ask as, when your account belongs to more than one",
          args: {
            name: "id",
          },
        },
        {
          name: "--no-context",
          description: "do not send anything about the local project",
        },
        {
          name: "--json",
          description: "machine-readable output",
        },
      ],
    },
    {
      name: "mcp",
      description:
        "run a stdio bridge to the hosted MCP server — for Claude Desktop and other local-only clients",
    },
    {
      name: "api",
      description:
        "call any API operation by its operationId (generated from the OpenAPI spec)",
      subcommands: [
        {
          name: "list",
          description: "list the API operations",
          args: {
            name: "text",
            isOptional: true,
          },
          options: [
            {
              name: "--json",
              description: "machine-readable output",
            },
          ],
        },
        {
          name: "call",
          description: "call one operation and print the JSON response",
          args: {
            name: "operationId",
          },
          options: [
            {
              name: ["-p", "--path"],
              description: "a path parameter (repeatable)",
              args: {
                name: "name=value",
              },
            },
            {
              name: ["-q", "--query"],
              description: "a query parameter (repeatable)",
              args: {
                name: "name=value",
              },
            },
            {
              name: ["-d", "--data"],
              description: "the request body",
              args: {
                name: "json|@file|-",
              },
            },
            {
              name: "--org",
              description:
                "act for this organisation (sent as the organisation header)",
              args: {
                name: "id",
              },
            },
            {
              name: "--dry-run",
              description: "print the request instead of sending it",
            },
          ],
        },
      ],
    },
  ],
};

export default completionSpec;
