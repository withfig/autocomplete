const completionSpec: Fig.Spec = {
  name: "csh",
  description: "C shell command interpreter",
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
      description: "Execute commands from the first non-option argument",
      args: {
        name: "command",
      },
    },
    {
      name: "-b",
      description: "Force a break from option processing",
    },
    {
      name: "-e",
      description: "Exit on any error",
    },
    {
      name: "-f",
      description: "Fast start, skipping .cshrc",
    },
    {
      name: "-i",
      description: "Run as an interactive shell",
    },
    {
      name: "-n",
      description: "Parse commands without executing them",
    },
    {
      name: "-s",
      description: "Read commands from standard input",
    },
    {
      name: "-t",
      description: "Read and execute one input line",
    },
    {
      name: "-v",
      description: "Echo input lines",
    },
    {
      name: "-x",
      description: "Echo commands before execution",
    },
    {
      name: "-h",
      description: "Show help",
    },
  ],
};

export default completionSpec;
