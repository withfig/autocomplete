const completionSpec: Fig.Spec = {
  name: "zsh",
  description: "Z shell command interpreter",
  args: {
    name: "script",
    description: "Shell script file to execute",
    template: "filepaths",
    isOptional: true,
    isVariadic: true,
  },
  options: [
    {
      name: "-c",
      description: "Read commands from the first non-option argument",
      args: {
        name: "command",
      },
    },
    {
      name: "-s",
      description: "Read commands from standard input",
    },
    {
      name: "-i",
      description: "Run as an interactive shell",
    },
    {
      name: ["-l", "--login"],
      description: "Act as a login shell",
    },
    {
      name: "-f",
      description: "Skip startup files",
    },
    {
      name: "-d",
      description: "Skip executing /etc/zshenv",
    },
    {
      name: "-o",
      description: "Set a shell option",
      args: {
        name: "option",
      },
    },
    {
      name: "-x",
      description: "Echo commands before execution",
    },
    {
      name: ["-h", "--help"],
      description: "Show help",
    },
    {
      name: "--version",
      description: "Show version",
    },
  ],
};

export default completionSpec;
