import { Title } from "@solidjs/meta";
import Counter from "~/components/Counter";
import { A } from "@solidjs/router";

export default function Home() {
  console.log("Index route rendered!"); // Debug log

  return (
    <main>
      <Title>Hello World</Title>
      <h1>Hello world!</h1>
      <Counter />
      <p>
        Visit{" "}
        <A href="https://start.solidjs.com" target="_blank">
          start.solidjs.com
        </A>{" "}
        to learn how to build SolidStart apps.
      </p>
    </main>
  );
}
