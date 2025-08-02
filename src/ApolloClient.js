import { ApolloClient, InMemoryCache } from '@apollo/client';

const client = new ApolloClient({
  uri: 'http://34.93.48.131:8000/cleaning/graphql/',
  cache: new InMemoryCache(),
});

export default client;
