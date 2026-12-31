const completionSpec: Fig.Spec = {
  name: "vmstat",
  description: "Report virtual memory statistics",
  args: [
    {
      name: "delay",
      description: "Delay between updates in seconds",
      isOptional: true,
    },
    {
      name: "count",
      description: "Number of updates to print",
      isOptional: true,
    },
  ],
  options: [
    {
      name: "-a",
      description: "Display active and inactive memory",
    },
    {
      name: "-f",
      description: "Display number of forks since boot",
    },
    {
      name: "-s",
      description: "Display memory statistics in table form",
    },
    {
      name: "-d",
      description: "Display disk statistics",
    },
    {
      name: "-D",
      description: "Display disk statistics summary",
    },
    {
      name: "-p",
      description: "Display partition-specific statistics",
      args: {
        name: "disk",
      },
    },
    {
      name: "-S",
      description: "Display swap statistics",
      args: {
        name: "unit",
        suggestions: ["k", "K", "m", "M"],
        isOptional: true,
      },
    },
    {
      name: "-w",
      description: "Wide output mode",
    },
    {
      name: "-t",
      description: "Include timestamp in output",
    },
    {
      name: "-h",
      description: "Display help",
    },
    {
      name: "-V",
      description: "Display version",
    },
  ],
};

export default completionSpec;
