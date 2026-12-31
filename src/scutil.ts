const preferences = ["ComputerName", "LocalHostName", "HostName"];

const completionSpec: Fig.Spec = {
  name: "scutil",
  description: "Interact with the macOS dynamic store and system configuration",
  options: [
    {
      name: "--prefs",
      description: "Interact with stored preferences",
      args: {
        name: "preference-file",
        template: "filepaths",
        isOptional: true,
      },
    },
    {
      name: "-r",
      description: "Check reachability of a node, address, or address pair",
      args: {
        name: "node-or-address",
      },
    },
    {
      name: "-W",
      description: "Watch reachability instead of exiting immediately",
    },
    {
      name: "-w",
      description: "Wait for a dynamic store key to exist",
      args: {
        name: "dynamic-store-key",
      },
    },
    {
      name: "-t",
      description: "Time to wait for a key",
      args: {
        name: "timeout",
      },
    },
    {
      name: "--get",
      description: "Display a preference",
      args: {
        name: "preference",
        suggestions: preferences,
      },
    },
    {
      name: "--set",
      description: "Set a preference",
      args: [
        {
          name: "preference",
          suggestions: preferences,
        },
        {
          name: "value",
          isOptional: true,
        },
      ],
    },
    {
      name: "--dns",
      description: "Show DNS configuration",
    },
    {
      name: "--proxy",
      description: "Show proxy configuration",
    },
    {
      name: "--nwi",
      description: "Show network information",
    },
    {
      name: "-a",
      description: "Iterate over all interfaces with --nwi",
    },
    {
      name: "--nc",
      description: "Show VPN network configuration information",
    },
    {
      name: "--renew",
      description: "Re-evaluate network configuration on an interface",
      args: {
        name: "interface-name",
        isOptional: true,
      },
    },
  ],
};

export default completionSpec;
