const completionSpec: Fig.Spec = {
  name: "yard",
  description: "Generate documentation for Ruby code",
  args: {
    name: "files",
    description: "Ruby source files or directories to document",
    template: "filepaths",
    isVariadic: true,
    isOptional: true,
  },
  options: [
    {
      name: "--db",
      description: "Use a specific yardoc database file",
      args: {
        name: "file",
        template: "filepaths",
      },
    },
    {
      name: "--doc",
      description: "Directory to write generated documentation to",
      args: {
        name: "directory",
        template: "folders",
      },
    },
    {
      name: "-b",
      description: "Build documentation and save it to the database",
    },
    {
      name: "-n",
      description: "Do not save generated documentation",
    },
    {
      name: "--server",
      description: "Run a local documentation server",
    },
    {
      name: "--port",
      description: "Port for the documentation server",
      args: {
        name: "port",
      },
    },
    {
      name: "--plugin",
      description: "Load a YARD plugin",
      isRepeatable: true,
      args: {
        name: "plugin",
      },
    },
    {
      name: "--no-private",
      description: "Do not document private methods",
    },
    {
      name: "--no-stats",
      description: "Do not print statistics",
    },
    {
      name: "--no-progress",
      description: "Do not print progress information",
    },
    {
      name: "--debug",
      description: "Enable debug output",
    },
    {
      name: "--backtrace",
      description: "Show backtrace on errors",
    },
    {
      name: "--quiet",
      description: "Suppress informational output",
    },
    {
      name: ["-v", "--version"],
      description: "Show YARD version",
    },
    {
      name: ["-h", "--help"],
      description: "Show help",
    },
  ],
};

export default completionSpec;
