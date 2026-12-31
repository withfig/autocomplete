const globalOptions: Fig.Option[] = [
  {
    name: ["-n", "--namespace"],
    description: "Scope the request to a namespace",
    args: {
      name: "namespace",
    },
  },
  {
    name: "--context",
    description: "Name of the kubeconfig context to use",
    args: {
      name: "context",
    },
  },
  {
    name: "--cluster",
    description: "Name of the kubeconfig cluster to use",
    args: {
      name: "cluster",
    },
  },
  {
    name: "--user",
    description: "Name of the kubeconfig user to use",
    args: {
      name: "user",
    },
  },
  {
    name: "--kubeconfig",
    description: "Path to the kubeconfig file",
    args: {
      name: "path",
      template: "filepaths",
    },
  },
  {
    name: ["-h", "--help"],
    description: "Show help",
  },
];

const resourceCommand = (
  name: string,
  description: string
): Fig.Subcommand => ({
  name,
  description,
  options: [...globalOptions],
  args: {
    name: "resource",
    isVariadic: true,
    isOptional: true,
  },
});

const completionSpec: Fig.Spec = {
  name: "oc",
  description: "Command line tool for OpenShift",
  options: [...globalOptions],
  subcommands: [
    {
      name: "login",
      description: "Log in to an OpenShift server",
      options: [...globalOptions],
      args: {
        name: "server",
        isOptional: true,
      },
    },
    {
      name: "logout",
      description: "Log out of the current OpenShift session",
      options: [...globalOptions],
    },
    {
      name: "whoami",
      description: "Display the current user",
      options: [...globalOptions],
    },
    {
      name: "project",
      description: "Switch to another project",
      options: [...globalOptions],
      args: {
        name: "project",
        isOptional: true,
      },
    },
    {
      name: "new-project",
      description: "Create a new project",
      options: [...globalOptions],
      args: {
        name: "name",
      },
    },
    {
      name: "projects",
      description: "List projects",
      options: [...globalOptions],
    },
    resourceCommand("get", "Display one or many resources"),
    resourceCommand("describe", "Show details of a specific resource"),
    resourceCommand("apply", "Apply a configuration to a resource"),
    resourceCommand("create", "Create a resource from a file or stdin"),
    resourceCommand("delete", "Delete resources by file or name"),
    resourceCommand("edit", "Edit a resource on the server"),
    resourceCommand("explain", "Documentation of resources"),
    resourceCommand("scale", "Set a new size for a resource"),
    resourceCommand("expose", "Expose a resource as a service"),
    resourceCommand("set", "Set specific features on objects"),
    resourceCommand("rollout", "Manage the rollout of a resource"),
    resourceCommand("run", "Run a particular image in a pod"),
    resourceCommand("cp", "Copy files to and from containers"),
    resourceCommand("port-forward", "Forward local ports to pods"),
    resourceCommand("proxy", "Run a proxy to the Kubernetes API server"),
    resourceCommand("exec", "Execute a command in a container"),
    resourceCommand("rsh", "Start a shell in a container"),
    resourceCommand("logs", "Print the logs for a container"),
    resourceCommand("debug", "Start a debug session for a pod"),
    resourceCommand("status", "Show an overview of the current project"),
    resourceCommand("version", "Show OpenShift client and server versions"),
    resourceCommand("api-resources", "Print supported API resources"),
    resourceCommand("api-versions", "Print supported API versions"),
    resourceCommand("cluster-info", "Show cluster information"),
    resourceCommand("config", "Modify kubeconfig files"),
    {
      name: "completion",
      description: "Generate shell completion scripts",
      options: [...globalOptions],
      args: {
        name: "shell",
        suggestions: ["bash", "fish", "powershell", "zsh"],
      },
    },
  ],
};

export default completionSpec;
