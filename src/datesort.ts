const completionSpec: Fig.Spec = {
  name: "datesort",
  description: "Sort dates or times chronologically",
  args: {
    name: "file",
    template: "filepaths",
    isVariadic: true,
    isOptional: true,
  },
  options: [
    {
      name: ["-i", "--input-format"],
      description: "Input date format",
      args: { name: "format" },
    },
    { name: ["-h", "--help"], description: "Show help" },
    { name: ["-V", "--version"], description: "Show version" },
  ],
};

export default completionSpec;
