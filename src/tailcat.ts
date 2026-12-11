const tcAddr: Fig.Arg = {
  name: "tc-addr",
  description: "Tailcat address, or a DNS name with a tailcat= TXT record",
};

const duration: Fig.Arg = { name: "duration" };

const serveServices: Fig.Suggestion[] = [
  { name: "all", description: "Serve all ports" },
  { name: "exit-node", description: "Run an exit node for all addresses" },
  { name: "ssh", description: "Public-key-authenticated SSH server" },
  { name: "no-auth-ssh", description: "Auth-free SSH server" },
  { name: "files", description: "File server for SFTP clients" },
  { name: "exec", description: "Run the command after -- for each connection" },
  { name: "perf", description: "Accept throughput tests from 'tailcat perf'" },
];

const serveOptions: Fig.Option[] = [
  {
    name: "--allow",
    description:
      "Comma-separated public keys allowed to access the server, or 'none'",
    args: { name: "keys", suggestions: ["none"] },
  },
  {
    name: "--full-address",
    description:
      "Print a longer tailcat address with embedded DERP server info",
  },
  {
    name: "--qr",
    description: "Display the tailcat address as a scannable QR code",
  },
  {
    name: "--files",
    description:
      "Directory to serve to SFTP clients, with optional :ro, :rw, :wo or :wo+ suffix",
    args: { name: "dir", template: "folders" },
  },
  {
    name: "--ssh-authorized-keys",
    description: "Comma-separated SSH public key sources for the 'ssh' service",
    args: { name: "sources" },
  },
  {
    name: "--psk",
    description:
      "Include a WireGuard pre-shared key in the tailcat address (default: true)",
    args: { name: "bool", suggestions: ["true", "false"] },
  },
  {
    name: "--hybrid",
    description:
      "EXPERIMENTAL: use the hybrid post-quantum (ML-KEM-768) WireGuard handshake",
  },
  {
    name: "--log",
    description:
      "Log an access record to stderr for each client and connection",
  },
];

const completionSpec: Fig.Spec = {
  name: "tailcat",
  description:
    "Securely pipe or serve network connections over Tailscale's data plane",
  parserDirectives: { optionsMustPrecedeArguments: true },
  options: [
    {
      name: "--serve",
      description:
        "Comma-separated ports, port ranges, port mappings, Unix socket paths, or service names to serve",
      isPersistent: true,
      args: { name: "list", suggestions: serveServices },
    },
    {
      name: "--key",
      description:
        "'new' for an ephemeral key, a *.private.json path, or a saved key name",
      isPersistent: true,
      args: { name: "key", suggestions: ["new"], template: "filepaths" },
    },
    {
      name: "--verbose",
      description: "Be verbose",
      isPersistent: true,
    },
    {
      name: "--json",
      description:
        "In server mode, write listenAddr JSON to stdout; with perf, write results as JSON",
      isPersistent: true,
    },
    {
      name: "--derpmap-url",
      description:
        "URL of the JSON DERP map (default: https://tailcat.dev/derpmap.json)",
      isPersistent: true,
      args: { name: "url" },
    },
  ],
  args: [
    { ...tcAddr, isOptional: true },
    { name: "port", isOptional: true },
  ],
  subcommands: [
    {
      name: "serve",
      description:
        "Run a server (the default when tailcat is run with no arguments)",
      options: [
        ...serveOptions,
        {
          name: "--",
          description:
            "Command to run for each connection (exec service), or in place of a shell for SSH sessions",
          args: { name: "command", isCommand: true },
        },
      ],
      args: {
        name: "port,service,...",
        isOptional: true,
        isVariadic: true,
        suggestions: serveServices,
      },
    },
    {
      name: "ping",
      description: "Ping a server, reporting DERP or direct paths",
      options: [
        {
          name: "--until-direct",
          description:
            "Keep pinging until a pong arrives over a direct (non-DERP) path",
        },
        {
          name: "--timeout",
          description: "Give up after this long (default: 10s)",
          args: duration,
        },
      ],
      args: tcAddr,
    },
    {
      name: "perf",
      description: "Measure throughput and latency to a server (iperf-like)",
      options: [
        { name: "--udp", description: "Test UDP instead of TCP" },
        {
          name: "--reverse",
          description: "Have the server send to the client",
        },
        { name: "--bidir", description: "Send in both directions at once" },
        {
          name: "--time",
          description: "How long to send (default: 10s)",
          args: duration,
        },
        {
          name: "--bytes",
          description:
            "Send this many bytes per stream, with optional K, M, or G suffix",
          args: { name: "bytes" },
        },
        {
          name: "--parallel",
          description: "Number of parallel streams (default: 1)",
          args: { name: "n" },
        },
        {
          name: "--length",
          description: "Bytes per TCP write or UDP datagram (default: 0)",
          args: { name: "n" },
        },
        {
          name: "--bitrate",
          description:
            "Target bits per second per stream, with optional K, M, or G suffix",
          args: { name: "bitrate" },
        },
        {
          name: "--interval",
          description:
            "How often to print progress; 0 disables progress lines (default: 1s)",
          args: duration,
        },
        {
          name: "--timeout",
          description:
            "How long to wait for a direct path before giving up (default: 10s)",
          args: duration,
        },
        {
          name: "--via-derp",
          description:
            "Run the test even if the path stays relayed through a DERP server",
        },
      ],
      args: tcAddr,
    },
    {
      name: "socks",
      description: "Run a SOCKS5 proxy that dials tailcat servers",
      options: [
        {
          name: "--listen",
          description:
            "SOCKS5 proxy listen [address]:port (default: 127.0.0.1:0)",
          args: { name: "addr:port" },
        },
      ],
      args: [
        { ...tcAddr, isOptional: true },
        { name: "cmd", isOptional: true, isCommand: true },
      ],
    },
    {
      name: "recv",
      description: "Receive files: serve a directory as a write-only drop box",
      options: [
        {
          name: "--accept-dirs",
          description:
            "Accept directory trees (tailcat cp -r), keeping requested file names",
        },
        ...serveOptions,
      ],
      args: { name: "dir", isOptional: true, template: "folders" },
    },
    {
      name: "ssh",
      description: "Connect the system ssh client through a tailcat server",
      options: [
        {
          name: "-p",
          description:
            "Port number, or ip:port to reach via the server's exit node (default: 22)",
          args: { name: "port|ip:port" },
        },
        {
          name: "-i",
          description: "Private key file to authenticate with",
          args: { name: "identity-file", template: "filepaths" },
        },
        {
          name: "--skip-dns-safety-check",
          description:
            "Don't probe a DNS-named destination for whether it gives SSH access to strangers",
        },
      ],
      args: [
        { name: "[user@]tc-addr" },
        { name: "command", isOptional: true, isCommand: true },
      ],
    },
    {
      name: "cp",
      description:
        "Copy files to or from a tailcat server, using the system scp",
      options: [
        { name: "-r", description: "Recursively copy directories" },
        { name: "-p", description: "Preserve modification times and modes" },
        {
          name: "-P",
          description:
            "Port number of the server's SSH (file service) port (default: 22)",
          args: { name: "port" },
        },
        {
          name: "-i",
          description: "Private key file to authenticate with",
          args: { name: "identity-file", template: "filepaths" },
        },
      ],
      args: {
        name: "source... target",
        isVariadic: true,
        template: "filepaths",
      },
    },
    {
      name: "ls",
      description: "List files on a tailcat server",
      options: [
        {
          name: "-l",
          description: "Long listing: permissions, size, and modification time",
        },
      ],
      args: { name: "tc-addr[:path]" },
    },
    {
      name: "forward",
      description: "Forward local TCP ports to a tailcat server",
      options: [
        {
          name: "--bind",
          description: "Listen address (default: 127.0.0.1)",
          args: { name: "addr" },
        },
        {
          name: "--open-browser",
          description:
            "Open a web browser to the local listener once it's listening",
        },
      ],
      args: [
        tcAddr,
        {
          name: "[local:]remote-port|local-port:remote-ip:remote-port",
          isVariadic: true,
        },
      ],
    },
    {
      name: "browse",
      description: "Open a web browser to a tailcat server's port 80",
      args: tcAddr,
    },
    {
      name: "parse",
      description: "Decode a tailcat address and print its fields as JSON",
      args: tcAddr,
    },
    {
      name: "resolve",
      description:
        "Expand a short tailcat address to embed its DERP server info",
      args: tcAddr,
    },
    {
      name: "genkey",
      description: "Generate, list, or delete saved keys",
      options: [
        {
          name: "--key",
          description: "Key path (if it contains a slash) or name. Required",
          args: { name: "name", suggestions: ["default", "client-default"] },
        },
        { name: "--client", description: "Generate a client identity key" },
        { name: "--force", description: "Force overwrite of existing key" },
        { name: "--delete", description: "Delete the key named by --key" },
        { name: "--list", description: "List saved key names and exit" },
        {
          name: "--region",
          description:
            "Region ID, code, substring, hostname(s), 'auto', or 'list' (default: auto)",
          args: { name: "region", suggestions: ["auto", "list"] },
        },
        {
          name: "--fixed-region",
          description:
            "Discover the nearest DERP region now and bake it into the key",
        },
        {
          name: "--embed-derp-map",
          description: "Embed the DERP map nodes in the tailcat address",
        },
        {
          name: "--psk",
          description: "Include a WireGuard pre-shared key (default: true)",
          args: { name: "bool", suggestions: ["true", "false"] },
        },
      ],
    },
    {
      name: "printpub",
      description: "Print the public key of the client key that would be used",
    },
    { name: "version", description: "Print the tailcat version" },
    {
      name: "readme",
      description:
        "Print the tailcat README (documentation with usage examples)",
    },
  ],
};

export default completionSpec;
