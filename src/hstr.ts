const completionSpec: Fig.Spec = {
  name: "hstr",
  description: "Shell history suggest box",
  options: [
    {
      name: ["-h", "--help"],
      description: "Display help",
    },
    {
      name: ["-V", "--version"],
      description: "Display version",
    },
    {
      name: "--show-blacklist",
      description: "Show blacklisted commands",
    },
    {
      name: "--show-aliases",
      description: "Show aliases",
    },
    {
      name: "--show-favorites",
      description: "Show favorite commands",
    },
    {
      name: "--show-history",
      description: "Show history",
    },
    {
      name: "--show-config",
      description: "Show configuration",
    },
    {
      name: "--non-interactive",
      description: "Run in non-interactive mode",
    },
    {
      name: "--case-sensitive",
      description: "Use case-sensitive matching",
    },
    {
      name: "--ignore-case",
      description: "Use case-insensitive matching",
    },
  ],
};

export default completionSpec;
