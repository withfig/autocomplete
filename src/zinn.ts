// Generated from the zinn CLI (https://www.npmjs.com/package/zinnector) by Zinn Digital.
const completionSpec: Fig.Spec = {
  name: "zinn",
  description:
    "Zinn Deploy — ship the app your AI coder wrote, and run it locally",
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
      name: "deploy",
      description:
        "build the directory's pushed git branch, or upload the folder when it has none, and release it (creates the app on first run; signed out, a 24-hour trial with a link to keep it)",
      args: {
        name: "dir",
        isOptional: true,
      },
      options: [
        {
          name: "--plan",
          description: "plan for a NEW app",
          args: {
            name: "plan",
          },
        },
        {
          name: "--app",
          description:
            "link this directory to an app you already have, instead of a new one",
          args: {
            name: "id",
          },
        },
        {
          name: "--org",
          description:
            "organisation for a NEW app, when your key reaches more than one (zinn whoami)",
          args: {
            name: "id",
          },
        },
        {
          name: "--upload",
          description:
            "upload the folder as it is on disk, even when it has a pushed git branch",
        },
      ],
    },
    {
      name: "dev",
      description:
        "run the app locally with the live app's environment variables",
      args: {
        name: "dir",
        isOptional: true,
      },
      options: [
        {
          name: "--cmd",
          description:
            "the command that starts the app (otherwise npm run dev/start, or the Dockerfile)",
          args: {
            name: "command",
          },
        },
        {
          name: "--print-env",
          description:
            "print the live app's plain environment as a .env file and exit",
        },
      ],
    },
  ],
};

export default completionSpec;
