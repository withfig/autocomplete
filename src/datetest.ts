const completionSpec: Fig.Spec = {
  name: "datetest",
  description: "Compare dates or times",
  args: {
    name: "date",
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
