const completionSpec: Fig.Spec = {
  name: "tput",
  description: "Query terminfo database and initialize terminal",
  args: {
    name: "capname",
    description: "Terminal capability or action to perform",
    suggestions: [
      "clear",
      "reset",
      "init",
      "sgr0",
      "bold",
      "dim",
      "smul",
      "rmul",
      "rev",
      "blink",
      "setaf",
      "setab",
      "cup",
      "cols",
      "lines",
      "sc",
      "rc",
      "el",
      "ed",
      "civis",
      "cnorm",
    ],
  },
  options: [
    {
      name: "-T",
      description: "Indicate terminal type",
      args: {
        name: "type",
        description: "Terminal type",
      },
    },
    {
      name: "-S",
      description: "Read terminfo capabilities from standard input",
    },
    {
      name: "-V",
      description: "Print version information and exit",
    },
  ],
};

export default completionSpec;
