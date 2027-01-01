import { completionSpec as gradleSpec } from "./gradle";

const completionSpec: Fig.Spec = {
  ...gradleSpec,
  name: "gradlew",
  description: "Gradle Wrapper",
};

export default completionSpec;
