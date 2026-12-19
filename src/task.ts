import goTask from "./task/go-task";
import taskWarrior from "./task/taskwarrior";

const completionSpec: Fig.Spec = {
  name: "task",
  // loadSpec doesn't work for root commands (https://github.com/withfig/autocomplete/issues/223)
  generateSpec: async (_tokens, executeShellCommand) => {
    const { stdout, stderr } = await executeShellCommand({
      command: "task",
      // eslint-disable-next-line @withfig/fig-linter/no-useless-arrays
      args: ["--help"],
    });
    // go-task 3.43 dropped the "Task" prefix from --version output, so the
    // version string can't tell the two tools apart. Its help always mentions
    // Taskfile, while taskwarrior has no such concept. go-task prints help to
    // stderr, hence checking both streams.
    return `${stdout}${stderr}`.includes("Taskfile") ? goTask : taskWarrior;
  },
};

export default completionSpec;
