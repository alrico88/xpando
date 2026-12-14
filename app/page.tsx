import Credits from './components/Credits';
import Unshortener from './components/Unshortener';
import Link from 'next/link';
import { headers } from 'next/headers';
import { Suspense } from 'react';
import { FiArrowRight as IconRight } from 'react-icons/fi';
import { Russo_One } from 'next/font/google';

const titleFont = Russo_One({
  weight: ['400'],
  subsets: ['latin'],
});

export default async function Index({
  searchParams,
}: {
  searchParams: Promise<{ site?: string }>;
}) {
  const { site } = await searchParams;

  const requestHeaders = await headers();
  const host =
    requestHeaders.get('x-forwarded-host') ?? requestHeaders.get('host');
  const isLocal =
    host?.startsWith('localhost') || host?.startsWith('127.0.0.1');
  const proto =
    requestHeaders.get('x-forwarded-proto') ?? (isLocal ? 'http' : 'https');
  const origin = host ? `${proto}://${host}` : '';
  const apiUrl = `${origin}/api/resolve?site=${
    site ? encodeURIComponent(site) : 'YOUR_URL_HERE'
  }`;

  return (
    <>
      <div className="d-flex flex-column h-100">
        <main className="bg-inverse">
          <div className="container text-center">
            <div className="row align-items-center">
              <div className="col">
                <div className="row py-4">
                  <div className="col">
                    <h1 className="fw-bold display-3" style={titleFont.style}>
                      <Link href="/" className="link-unstyled">
                        Xpando
                      </Link>
                    </h1>
                    <div className="lead">Unshorten any URL</div>
                  </div>
                </div>
                <div className="row justify-content-center mb-5">
                  <div className="col-md-6 col-12">
                    <form className="form" method="GET">
                      <div className="form-group">
                        <label className="form-label" htmlFor="site">
                          URL to resolve
                        </label>
                        <div className="vstack gap-2">
                          <input
                            autoFocus
                            className="form-control form-control-lg text-center"
                            type="text"
                            id="site"
                            name="site"
                            defaultValue={site}
                            placeholder="https://ex.ample/1e233"
                          />
                          <button className="btn btn-primary btn-lg">
                            Go <IconRight className="icon"></IconRight>
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <section className="bg-accent-subtle flex-grow-1">
          <div className="container text-center">
            <div className="row py-5">
              <div className="col">
                <div className="vstack gap-3">
                  {site && (
                    <div className="row justify-content-center">
                      <div className="col-md-6 col-12">
                        <Suspense
                          fallback={
                            <div
                              className="d-flex align-items-center justify-content-center gap-2 py-3"
                              role="status"
                            >
                              <span
                                className="spinner-border spinner-border-sm"
                                aria-hidden="true"
                              ></span>
                              <span>Resolving URL…</span>
                            </div>
                          }
                        >
                          <Unshortener url={site}></Unshortener>
                        </Suspense>
                      </div>
                    </div>
                  )}
                  <div className="row text-center justify-content-center">
                    <div className="col-md-6 col-12">
                      For API usage, use <code>{apiUrl}</code>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Credits></Credits>
      </div>
    </>
  );
}
