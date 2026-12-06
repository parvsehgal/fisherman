import express, { type Request, type Response } from 'express';
import { error } from 'node:console';
const router = express.Router();
import { db } from '../db/'
import { eventsTable, webhooksTable } from '../db/schema';
import { eq } from 'drizzle-orm';


export interface AuthedRequest extends Request {
  client?: { id: string; username: string; email: string };
}

router.get('/health', (req: AuthedRequest, res: Response) => {
  try {
    if (!req.client) throw new Error("client obj not present")
    res.status(200).json({
      success: true,
      message: "if here then user is logged in and can proceed with the dashboard view",
      client: req.client
    })
  } catch (err) {
    console.log(err)
  }
})

router.get('/getClientHooks', async (req: AuthedRequest, res) => {
  try {
    if (!req.client) throw new Error("client data not found")
    console.log('in /getClientHooks')

    //get all available events 
    const eventsArr = await db.select({
      id: eventsTable.id,
      eventName: eventsTable.eventName
    }).from(eventsTable)
    console.log(eventsArr)

    //get client's registered webhooks
    const clientHooksArr = await db.select({
      id: webhooksTable.id,
      webhookUrl: webhooksTable.webhookUrl,
      enabled: webhooksTable.enabled,
      eventsSubscribed: webhooksTable.eventsSubscribed,
      description: webhooksTable.description
    }).from(webhooksTable).where(eq(webhooksTable.clientId, req.client.id))
    console.log(eventsArr)
    console.log(clientHooksArr)

    //send the available event and clients webhook to the frontend
    res.status(200).json({
      success: true,
      data: { eventsArr, clientHooksArr },
    })
  } catch (err) {
    console.log(err)
  }
})

export default router;
