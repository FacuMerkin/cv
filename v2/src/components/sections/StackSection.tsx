import { Fragment } from "react";
import { motion } from "framer-motion";
import { stack } from "../../data/cv";
import { CodeView, Comment, Kw, Line, P, Prop } from "../ui/Code";
import { Tag, accentStyle } from "../ui/primitives";

/** stack.config.js — habilidades agrupadas por categoría. */
export function StackSection() {
  return (
    <CodeView>
      <Line>
        <Comment>// stack.config.js — herramientas que uso en el día a día</Comment>
      </Line>
      <Line>
        <Comment>// Pasá el mouse (o tocá) un tag para ver cómo lo uso</Comment>
      </Line>
      <Line />
      <Line>
        <Kw>export default</Kw> <P>{"{"}</P>
      </Line>

      {stack.map((g, i) => (
        <Fragment key={g.key}>
          <Line indent={1}>
            <Prop>{g.key}</Prop>
            <P>: [</P>{" "}
            <span style={accentStyle(g.accent)} className="font-sans text-[15px] font-semibold not-italic text-(--accent)">
              {g.label}
            </span>
          </Line>
          <Line block indent={2}>
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-wrap gap-2"
            >
              {g.items.map((it) => (
                <Tag key={it.name} name={it.name} tip={it.tip} size="lg" />
              ))}
            </motion.div>
          </Line>
          <Line indent={1}>
            <P>{i < stack.length - 1 ? "]," : "]"}</P>
          </Line>
        </Fragment>
      ))}

      <Line>
        <P>{"};"}</P>
      </Line>
    </CodeView>
  );
}
