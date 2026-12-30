import { asset } from "@/lib/site";

interface Props {
  page: string;
  kicker: string;
  title: string;
  image: string;
}

export function PageHero({ page, kicker, title, image }: Props) {
  return (
    <div className="cover">
      <img src={asset(image)} alt="" />
      <span className="cover-columns" aria-hidden="true" />
      <div className="wrap relative flex items-end justify-end gap-5 py-14 text-right sm:py-24">
        <div className="min-w-0">
          <p className="m-0 text-base font-light italic text-[var(--gold)] sm:text-xl">{kicker}</p>
          <h1 className="title-xl mt-2 uppercase">{title}</h1>
        </div>
        <p className="m-0 flex-none border-l-2 border-[var(--gold)] pl-4 text-left">
          <span className="block text-xs">Page</span>
          <span className="text-3xl font-bold text-[var(--gold)] tabular-nums sm:text-4xl">{page}</span>
        </p>
      </div>
    </div>
  );
}
