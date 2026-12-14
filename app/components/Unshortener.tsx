import { unshorten } from '@/lib/unshorten';
import CopyButton from './CopyButton';
import { BsGlobeAmericas as IconGlobe } from 'react-icons/bs';
import { FaArrowsTurnRight as IconRedirect } from 'react-icons/fa6';
import { GrStatusUnknown as IconCode } from 'react-icons/gr';

interface Props {
  url: string;
}

function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
}

export default async function Unshortener(props: Props) {
  let data: Awaited<ReturnType<typeof unshorten>> | null = null;
  let err: string | undefined;

  try {
    data = await unshorten(props.url);
  } catch (error) {
    err = error instanceof Error ? error.message : String(error);
  }

  return data ? (
    <div className="list-group">
      <div className="list-group-item">
        <div className="hstack gap-2 justify-content-between flex-wrap">
          <div className="fw-bold">
            <IconGlobe className="icon"></IconGlobe> Link:
          </div>
          <div className="hstack gap-2 flex-wrap">
            {isHttpUrl(data.url) ? (
              <a href={data.url} target="_blank" rel="noopener noreferrer">
                {data.url}
              </a>
            ) : (
              <span>{data.url}</span>
            )}
            <CopyButton value={data.url} />
          </div>
        </div>
      </div>
      <div className="list-group-item">
        <div className="hstack gap-2 justify-content-between flex-wrap">
          <div className="fw-bold">
            <IconRedirect className="icon"></IconRedirect> Redirected:
          </div>{' '}
          {data.redirected ? 'Yes' : 'No'}
        </div>
      </div>
      <div className="list-group-item">
        <div className="hstack gap-2 justify-content-between flex-wrap">
          <div className="fw-bold">
            <IconCode className="icon"></IconCode> Status code:
          </div>{' '}
          {data.status}
        </div>
      </div>
    </div>
  ) : (
    <div className="alert alert-danger mb-0">
      <div className="vstack gap-2">
        <div className="fw-bold">Error unshortening</div>
        <div>{err}</div>
      </div>
    </div>
  );
}
