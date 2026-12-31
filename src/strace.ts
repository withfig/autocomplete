const completionSpec: Fig.Spec = {
  name: "strace",
  description: "Trace system calls and signals",
  args: {
    name: "command",
    description: "Command and arguments to trace",
    isVariadic: true,
    isOptional: true,
  },
  options: [
    {
      name: "-o",
      description: "Write trace output to a file",
      args: {
        name: "file",
        template: "filepaths",
      },
    },
    {
      name: "-e",
      description: "Select which system calls or events to trace",
      isRepeatable: true,
      args: {
        name: "expr",
        suggestions: [
          "trace=file",
          "trace=process",
          "trace=network",
          "trace=signal",
          "trace=ipc",
          "trace=desc",
          "trace=memory",
        ],
      },
    },
    {
      name: "-p",
      description: "Attach to a running process",
      isRepeatable: true,
      args: {
        name: "pid",
      },
    },
    {
      name: "-P",
      description: "Trace only system calls accessing a path",
      isRepeatable: true,
      args: {
        name: "path",
        template: "filepaths",
      },
    },
    {
      name: "-s",
      description: "Maximum string length to print",
      args: {
        name: "size",
      },
    },
    {
      name: "-u",
      description: "Run command as a user",
      args: {
        name: "username",
      },
    },
    {
      name: "-f",
      description: "Trace child processes as they are created",
    },
    {
      name: "-ff",
      description: "Trace child processes into separate output files",
    },
    {
      name: "-F",
      description: "Trace forks and vforks",
    },
    {
      name: "-c",
      description: "Count time, calls, and errors for each system call",
    },
    {
      name: "-C",
      description: "Print summary like -c on exit",
    },
    {
      name: "-w",
      description: "Summarize time spent in system calls",
    },
    {
      name: "-q",
      description: "Suppress messages about attaching and exiting",
    },
    {
      name: "-v",
      description:
        "Print unabbreviated versions of environment and file structures",
    },
    {
      name: "-t",
      description: "Prefix each line with wall clock time",
    },
    {
      name: "-tt",
      description: "Prefix each line with wall clock time with microseconds",
    },
    {
      name: "-T",
      description: "Show the time spent in each system call",
    },
    {
      name: "-r",
      description: "Print relative timestamp for each system call",
    },
    {
      name: "-i",
      description: "Print instruction pointer at time of system call",
    },
    {
      name: "-k",
      description: "Print stack trace for each system call",
    },
    {
      name: "-y",
      description: "Print paths associated with file descriptors",
    },
    {
      name: "-yy",
      description:
        "Print paths and protocol-specific details for file descriptors",
    },
    {
      name: "-x",
      description: "Print non-ASCII strings in hexadecimal",
    },
    {
      name: "-xx",
      description: "Print all strings in hexadecimal",
    },
    {
      name: "-a",
      description: "Print alignment column for return values",
      args: {
        name: "column",
      },
    },
    {
      name: "-D",
      description: "Run tracer process as a detached grandchild",
    },
    {
      name: "-I",
      description: "Control interaction with other processes",
      args: {
        name: "mode",
        suggestions: ["1", "2", "3", "4"],
      },
    },
    {
      name: "-b",
      description: "Trace only specified system calls on detach",
      args: {
        name: "syscall",
      },
    },
    {
      name: "-O",
      description: "Overhead for system call",
      args: {
        name: "overhead",
      },
    },
    {
      name: "-S",
      description: "Sort output by specified column",
      args: {
        name: "sortby",
        suggestions: ["time", "calls", "name", "nothing"],
      },
    },
    {
      name: "-h",
      description: "Print help",
    },
    {
      name: "--help",
      description: "Print help",
    },
    {
      name: "-V",
      description: "Print version",
    },
  ],
};

export default completionSpec;
