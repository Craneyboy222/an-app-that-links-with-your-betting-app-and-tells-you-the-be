import { AppProps } from 'next/app';
import '../styles/globals.css';
import { Provider } from 'react-redux';
import { store } from '../redux/store';
import Head from 'next/head';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <Head>
        <title>Betting App</title>
        <meta name="description" content="Enterprise-grade betting application" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Component {...pageProps} />
    </Provider>
  );
}

export default MyApp;
