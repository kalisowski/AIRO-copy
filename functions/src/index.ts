import {
  Change,
  DocumentSnapshot,
  FirestoreEvent,
  onDocumentWritten,
} from 'firebase-functions/v2/firestore';
import { defineSecret } from 'firebase-functions/params';
import * as logger from 'firebase-functions/logger';
import { algoliasearch } from 'algoliasearch';

// Properly access the default export from algoliasearch

// Define Algolia secrets (set via Firebase CLI or console)
const ALGOLIA_APP_ID = defineSecret('ALGOLIA_APP_ID');
const ALGOLIA_ADMIN_KEY = defineSecret('ALGOLIA_ADMIN_KEY');

// Collection and index constants
const COLLECTION_PATH = 'gd-airo-2024-q4';
const ALGOLIA_INDEX_NAME = 'gd-airo-2024-q4';

function setupDataAndSearchClient(
  event: FirestoreEvent<
    Change<DocumentSnapshot> | undefined,
    {
      docId: string;
    }
  >,
) {
  const after = event.data?.after;
  const docId = event.params.docId;
  const client = algoliasearch(ALGOLIA_APP_ID.value(), ALGOLIA_ADMIN_KEY.value());
  return { after, docId, client };
}

// Reusable function to get the Algolia index client
export const syncToAlgoliaOnWrite = onDocumentWritten(
  {
    document: `${COLLECTION_PATH}/{docId}`,
    secrets: [ALGOLIA_APP_ID, ALGOLIA_ADMIN_KEY],
  },

  async (event) => {
    const { after, docId, client } = setupDataAndSearchClient(event);
    try {
      if (!after?.exists) {
        // Document was deleted
        await client.deleteObject({ indexName: ALGOLIA_INDEX_NAME, objectID: docId });
        logger.info(`Deleted document ${docId} from Algolia.`);
      } else {
        // Document was created or updated
        const data = after?.data() ?? {};
        data.objectID = docId;
        await client.saveObject({
          indexName: ALGOLIA_INDEX_NAME,
          body: data,
        });
        logger.info(`Saved/updated document ${docId} in Algolia.`);
      }
    } catch (error) {
      logger.error(`Failed to sync document ${docId} with Algolia`, error);
    }
  },
);
