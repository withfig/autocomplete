const completionSpec: Fig.Spec = {
  name: "sh",
  description: "Command language interpreter",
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
      name: ["-h", "--help"],
      description: "Show help",
    },
  ],
};

export default completionSpec;
