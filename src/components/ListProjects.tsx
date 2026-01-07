import { Button } from "./Button";
import { LinksProject } from "./LinksProject";

interface Props {
  title: string;
  description: string;
  stackNames: Array<string>;
  github: string;
  preview: string;
}

export const ListProjects = ({
  title,
  description,
  stackNames,
  github,
  preview,
}: Props) => {
  return (
    <>
      <h3 className=" md:col-span-1 text-md md:text-lg">{title}</h3>
      <p className=" md:col-span-1  truncate ... text-xs">{description}</p>
      <div className="md:col-span-3 flex gap-2 md:gap-4 flex-wrap">
        {stackNames.map((name) => (
          <Button>{name}</Button>
        ))}
      </div>
      <LinksProject github={github} preview={preview} />
    </>
  );
};
