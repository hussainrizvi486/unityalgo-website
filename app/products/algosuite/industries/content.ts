import type { IndustrySlug } from '@/lib/algosuite-industries';
import type { Shot } from '@/lib/algosuite-screenshots';

interface IndustryContent {
    title: string;
    hero: [string, string];
    screenLabel: string;
    reportingTitle: string;
    reports: { name: string; detail: string }[];
    setup: string;
    questions: { question: string; answer: string }[];
    description: string;
    introduction: string;
    shot: Shot;
    caption: string;
    modules: { name: string; detail: string }[];
    workflow: { title: string; steps: string[] };
}

export const industryContent = {
    retail: {
        hero: ['Point of sale for shops', 'and restaurants.'],
        screenLabel: 'Point of sale',
        reportingTitle: 'See what sold, when and at what price.',
        reports: [
            { name: 'Basket size and discounts', detail: 'Read average ticket alongside items per sale and discount given. If ticket value falls while basket size holds steady, check which offers changed the price paid.' },
            { name: 'Busy days and hours', detail: 'Compare invoice counts and sales across weekday and hour. Use the pattern to plan till coverage and schedule replenishment outside the busiest trading windows.' },
            { name: 'Item performance', detail: 'Compare units, average selling rate and share of sales by item. A high-volume basic and a higher-priced seasonal line can contribute very differently to revenue.' },
        ],
        setup: 'Start with one till and its POS profile. Bring the product or menu catalogue, units of measure, opening float, stock location and receipt requirements. For a shop, test a variant sale and a partial return. For a restaurant, ring through a table order and check the receipt against Sales by table. Finish both tests by counting the drawer and reviewing the shift report.',
        questions: [
            { question: 'How does a cashier find the right product?', answer: 'Search or scan the item, narrow the catalogue by category and check the stock indicator. Where an item has variants, confirm the selected variant before adding it to the order.' },
            { question: 'How can a restaurant review its table sales?', answer: 'Select a date range in Sales by table. Start with tables served and total sales, then compare invoice counts and average ticket by table. Use Busy hours to see which part of service generated the most transactions.' },
            { question: 'What happens to a sale made while the till is offline?', answer: 'Open Sync on the same till to see pending and uploaded transactions as well as entries that need attention. After the connection returns, use Sync now and review the status of the original transaction before entering anything again.' },
            { question: 'Which reports help a buyer choose what to reorder?', answer: 'Start with item-wise sales for the selected period. Compare quantities sold with stock by warehouse, then check incoming purchases before deciding how much to order.' },
            { question: 'How can a manager investigate a lower sales total?', answer: 'Compare sales, returns and discounts over the same period. Open the item-group or item-level view to see whether the difference came from a particular line, a promotion or a refund.' },
        ],
        title: 'Retail and restaurant POS software with inventory management',
        description: 'Explore AlgoSuite POS for retailers and restaurants. Manage checkout, held orders, receipts and refunds, then review table sales, cashier KPIs and stock by warehouse.',
        introduction: 'Open the till with a cash float, serve a shopper or take a restaurant order, and close the shift against counted cash. AlgoSuite connects each receipt to the items sold and gives managers a view of discounts, returns and table sales.',
        shot: 'pos',
        caption: 'The cashier can check stock, apply an offer and review the items and total before charging the customer.',
        modules: [
            { name: 'Counter checkout and receipts', detail: 'Search or scan an item, check availability and choose the right variant. Adjust the line quantity or rate, apply an offer and confirm the amount due. After payment the cashier can print the receipt or enter an email address to send it.' },
            { name: 'Held orders and customers', detail: 'Park an unfinished basket while a shopper chooses another item. Reopen it from Held sales and review the lines before charging. Use the walk-in account for a quick sale, search for a returning customer or create a customer at the till.' },
            { name: 'Restaurant tables and counter sales', detail: 'A takeaway customer can check out at the counter. For dine-in service, associate the sale with its table. The Sales by table report lets the manager compare invoices, average ticket and share of sales for tables served during the selected period.' },
            { name: 'Item catalogue and warehouse stock', detail: 'Look up item IDs, groups, units and variants in the catalogue. At the till, stock filters show which products are available. Behind the counter, compare units on hand, reserved quantities and projected stock across warehouses.' },
            { name: 'Refunds and offline sales', detail: 'Find the original invoice, choose the quantities to return and review the refund before confirming it. The offline queue tracks sales and returns made on this till during a connection loss. After reconnecting, check which records uploaded and which need attention.' },
            { name: 'Purchasing and replenishment', detail: 'Compare units sold with days of stock cover to identify items running low. Check other warehouses before placing an order. The purchasing report lists quantities bought, supplier counts and average rates for the buying team.' },
            { name: 'Promotions and item notes', detail: 'Apply a coupon to a basket or adjust a line discount as a percentage or flat amount. Keep an item note with the line and use the order note for a message that should appear on the receipt.' },
            { name: 'Cash shifts and closing', detail: 'Start the shift under the right POS profile and enter the opening cash. At close, review invoice and item counts, enter the counted cash and inspect any difference from the expected drawer balance. A Z report is available from the closing screen.' },
            { name: 'Cashier and trading reports', detail: 'Review returns and discounts alongside net sales, average ticket and items per sale. Compare cashiers over the same period and use busy hours and busy days to plan coverage at the counter or during meal service.' },
        ],
        workflow: { title: 'From opening the till to counting the drawer', steps: [
            'Select the POS profile and enter the opening cash. Build the first order from the catalogue, then confirm quantities, discounts and any receipt note.',
            'If the customer steps away, hold the basket. Resume it when they return, take payment and print or email their receipt.',
            'For a refund, find the sale by invoice or customer, select the returned items and check the refund amount. Use the original invoice to trace the adjustment.',
            'At shift close, compare counted cash with the expected balance and review the Z report. Follow up on a difference while the cashier still has the receipts to hand.',
        ] },
    },
    logistics: {
        hero: ['Logistics ERP', 'from dock to dispatch.'],
        screenLabel: 'Stock dashboard',
        reportingTitle: 'Find the handoff holding up a delivery.',
        reports: [
            { name: 'Open purchase receipts', detail: 'Compare expected quantities with actual receipts by warehouse. A short receipt changes what can be allocated even when the supplier marks the consignment shipped.' },
            { name: 'Stock by location', detail: 'Read source and destination balances alongside transfer records. Check whether a pallet is awaiting receipt before promising another shipment from that location.' },
            { name: 'Unfulfilled order lines', detail: 'Compare ordered, picked and dispatched quantities. Use the difference to give the customer an update on the specific lines still outstanding.' },
        ],
        setup: 'Map the receiving bay, storage locations and dispatch warehouses. Bring a purchase order, a short receipt and a delivery note from the same transaction. Test the handoff with the receiving clerk and dispatcher, including what happens when a carton arrives damaged.',
        questions: [
            { question: 'How do receiving teams handle a short delivery?', answer: 'Enter the quantity physically received against the purchase order. Keep the missing quantity open for supplier follow-up and allocate only the stock that has been accepted.' },
            { question: 'What connects the warehouse and the billing desk?', answer: 'The delivery note identifies the order, destination and items dispatched. Accounts can use that reference to check shipped quantities before preparing the customer invoice.' },
            { question: 'What should we bring if a carrier manages transport?', answer: 'Bring an example consignment reference, delivery confirmation and exception message. These establish which events the carrier owns and which records your warehouse needs during implementation.' },
        ],
        title: 'Logistics ERP for warehouse and dispatch teams',
        description: 'Explore warehouse receiving, stock transfers and dispatch with AlgoSuite logistics ERP. See how a delivery note connects picking, fulfilment and billing.',
        introduction: 'When a shipment crosses two warehouses, the receiving clerk and dispatch desk need to agree on what moved. Stock entries and delivery notes give them a shared record of the handoff.',
        shot: 'inventory',
        caption: 'The stock dashboard brings warehouse counts, purchase receipts and delivery trends into one view.',
        modules: [
            { name: 'Inbound receiving', detail: 'Compare the incoming items and quantities with the purchase order. Record the receiving warehouse and leave any short delivery visible for follow-up.' },
            { name: 'Warehouse transfers', detail: 'Record the source, destination and quantity for each movement. Check the destination balance before promising those units to another customer.' },
            { name: 'Picking and dispatch', detail: 'Use the customer order to prepare the pick, then issue a delivery note for the quantity that actually leaves. The open balance tells dispatch what still needs shipping.' },
            { name: 'Delivery and billing', detail: 'Give accounts the delivery reference and shipped quantities. If a customer queries an invoice, the team can trace the billed items back to the dispatch record.' },
            { name: 'Supply planning', detail: 'Compare outstanding demand with stock on hand and incoming supplier orders. Identify which warehouse can release goods and which order still depends on a supplier delivery.' },
            { name: 'Returns and delivery exceptions', detail: 'Reference the original dispatch when goods come back. Record the receiving location and condition so the warehouse can separate sellable units from stock awaiting inspection.' },
        ],
        workflow: { title: 'One order, two dispatches', steps: [
            'The warehouse receives an order for twelve cartons. Eight are on hand and four are at another location.',
            'Dispatch the eight available cartons against the order. Record a transfer for the remaining four so the next shift knows where they are coming from.',
            'Once the second dispatch leaves, compare both delivery notes with the order before billing the customer.',
        ] },
    },
    manufacturing: {
        hero: ['Manufacturing ERP for', 'the production floor.'],
        screenLabel: 'Production desktop',
        reportingTitle: 'Read production progress in quantities the floor can verify.',
        reports: [
            { name: 'Component shortages', detail: 'Compare the quantities required for open work orders with available components. Identify the missing part that prevents release, even when most of the batch is ready.' },
            { name: 'Material usage', detail: 'Review issued quantities against the bill of materials for actual output. An extra issue may point to scrap, a substitution or a parts list that needs revision.' },
            { name: 'Finished output', detail: 'Compare completed quantity with accepted units and items awaiting inspection. The distinction matters when sales gives a customer a dispatch date.' },
        ],
        setup: 'Choose one repeatable product. Bring its current bill of materials, units of measure, normal batch size and inspection criteria. Walk one batch through stores, production and quality review, including a shortage and a rejected unit, before adding more product families.',
        questions: [
            { question: 'How does a bill of materials help a planner?', answer: 'It describes the components and quantities required per finished item. Multiplying that requirement by the planned batch size gives the stores team a starting point for checking availability.' },
            { question: 'What should we record when output differs from plan?', answer: 'Record the actual quantity completed and materials consumed against the work order. Keep an explanation for scrap or rework so the planner can distinguish process loss from outstanding work.' },
            { question: 'How do quality checks affect availability for sale?', answer: 'Use the inspection outcome to separate accepted output from units held for rework. Confirm the finished goods balance before reserving any part of the batch for a customer.' },
        ],
        title: 'Manufacturing ERP for materials and production',
        description: 'Plan a production batch with AlgoSuite manufacturing ERP. Explore bills of materials, work orders, raw material issues and finished goods quality checks.',
        introduction: 'A production planner needs to know whether the next batch can start and a stores team needs to know what to issue. The bill of materials connects those decisions to the same finished item.',
        shot: 'desktop',
        caption: 'The desktop places Manufacturing beside Procurement and Stock, the workspaces a planner uses to prepare a batch.',
        modules: [
            { name: 'Bills of materials (BOMs)', detail: 'List the components and quantities needed for one finished item. Scale the requirement to the batch size and check the parts list before releasing work to the floor.' },
            { name: 'Material planning and purchasing', detail: 'Compare component demand with raw material stock and outstanding purchases. Buyers can see which missing part would hold up the batch.' },
            { name: 'Work orders', detail: 'Tie the target quantity and materials to a production order. Record what the floor receives and what it completes so the planner can follow work in progress.' },
            { name: 'Quality and finished goods', detail: 'Record inspection findings against the batch. Separate the units that need rework from those ready to move into the finished goods warehouse.' },
            { name: 'Production scheduling', detail: 'Review open work orders alongside material availability and target dates. Sequence batches so a job waiting on a component does not displace one that stores can release today.' },
            { name: 'Consumption and batch review', detail: 'Compare material issues with finished output after the run. Keep the work order reference with additional issues so the next batch review can explain the variance.' },
        ],
        workflow: { title: 'Planning a batch of fifty assemblies', steps: [
            'Use the bill of materials to calculate the components for fifty units and check availability in stores.',
            'Raise the purchase request for the shortage, then issue components against the work order when the batch is ready.',
            'Compare material used with output, record the inspection and release the accepted assemblies for sale.',
        ] },
    },
    'distribution-and-wholesale': {
        hero: ['Wholesale distribution ERP', 'from quote to collection.'],
        screenLabel: 'Selling dashboard',
        reportingTitle: 'See which trade orders need a decision today.',
        reports: [
            { name: 'Open orders to deliver', detail: 'Review open customer orders against warehouse stock. A remaining quantity after the first shipment is the starting point for the next allocation.' },
            { name: 'Delivered orders to bill', detail: 'Compare delivery references with invoice lines. A part shipment can be ready to invoice while the rest of the trade order is still waiting for stock.' },
            { name: 'Trade debtor balances', detail: 'Apply each remittance to the invoices it covers. Review older balances with the account manager before agreeing terms for a new bulk order.' },
        ],
        setup: 'Start with a trade customer, a supplier and a product sold in both units and cartons. Confirm pack conversions, agreed prices and credit terms. Test a repeat order through a partial delivery, supplier receipt and final payment before importing the wider catalogue.',
        questions: [
            { question: 'Can sales distinguish unit and carton pricing?', answer: 'Use an explicit selling unit and agreed rate on the quotation. Verify the pack conversion against the stock unit before the warehouse picks the order.' },
            { question: 'How can a distributor avoid buying the same shortfall twice?', answer: 'Review stock on hand, quantities already promised and open supplier orders together. Pass the uncovered demand to purchasing with the original customer order reference.' },
            { question: 'How do returns affect a trade customer’s balance?', answer: 'Reference the invoice and delivery, check the goods received back and record the agreed credit. Reconcile the credit with the open account before sending the next statement.' },
        ],
        title: 'Wholesale distribution ERP for trade orders and purchasing',
        description: 'Explore AlgoSuite ERP for distributors and wholesalers. Connect trade pricing, bulk sales orders, supplier purchasing, partial deliveries and receivables.',
        introduction: 'A trade order can involve carton pricing, several deliveries and payment on account. Give sales, warehouse staff and credit control the same order reference from quotation to collection.',
        shot: 'salesDashboard',
        caption: 'The selling dashboard brings open deliveries, orders to bill and active customers into the same review.',
        modules: [
            { name: 'Trade quotations and bulk orders', detail: 'Record the buyer’s agreed price, unit of measure and payment terms on the quotation. Carry those details into the sales order so a carton is billed at the carton price.' },
            { name: 'Purchasing for wholesale demand', detail: 'Review open customer quantities against available stock before placing a supplier order. Existing purchase orders help buyers avoid ordering the same shortfall twice.' },
            { name: 'Allocation and partial deliveries', detail: 'Assign available stock to the trade order and record each shipment separately. Sales can explain what the retailer received and which cases remain on backorder.' },
            { name: 'Trade invoices and receivables', detail: 'Invoice the delivered quantities under the agreed terms. Apply incoming payments to the relevant invoices so the account manager can discuss the remaining balance with the buyer.' },
            { name: 'Warehouse picking and packing', detail: 'Use the agreed selling unit when preparing the pick. Check cases against the customer order and record the warehouse that supplied each delivery.' },
            { name: 'Trade returns and credits', detail: 'Record the returned quantity against its original delivery. Separate the credit decision from the stock inspection so damaged cases do not become available for the next order.' },
        ],
        workflow: { title: 'Fulfilling a retailer’s repeat order', steps: [
            'Check the retailer’s carton price, order quantity and payment terms against the previous agreement.',
            'Reserve available cases, send the first delivery and place a supplier order for the balance.',
            'Match each invoice to its delivery. When a single payment covers both invoices, allocate it to the two outstanding amounts.',
        ] },
    },
    'financial-services': {
        title: 'Financial services ERP for accounting and client billing',
        hero: ['Financial services ERP for', 'the monthly close.'],
        screenLabel: 'Accounts dashboard',
        description: 'Explore AlgoSuite financial services ERP for client fee billing, receivables, supplier bills, bank reconciliation and management reporting.',
        introduction: 'Give an advisory firm’s billing desk, bookkeeper and finance lead a shared record of client fees, receipts and operating costs. Follow an invoice from the service agreement to the bank statement and the month-end review.',
        shot: 'finance',
        caption: 'Incoming and outgoing payments sit beside unpaid bills and the period’s profit and loss.',
        modules: [
            { name: 'Client fee billing', detail: 'Record the service period, fee basis and billing contact on each invoice. When a client asks about a charge, the billing team can identify which engagement and period it belongs to.' },
            { name: 'Accounts receivable', detail: 'Apply receipts to the invoices they settle. Keep disputed fees and part payments visible so account managers know what to discuss before the next billing cycle.' },
            { name: 'Vendor bills and expenses', detail: 'Tie a software subscription, contractor invoice or office expense to its supplier and expense account. Review the due date and prior payments before releasing funds.' },
            { name: 'Bank reconciliation', detail: 'Compare statement entries with recorded receipts and payments. Separate timing differences from missing entries and keep the bank reference with the transaction being investigated.' },
            { name: 'General ledger and close', detail: 'Organise income, operating costs and balances under a consistent chart of accounts. Trace an unexpected posting to the invoice, bill or payment behind it before closing the period.' },
            { name: 'Budgets and management accounts', detail: 'Compare spending by department with the budget for the same period. Give managers the underlying transactions when a cost line or client fee varies from plan.' },
        ],
        workflow: { title: 'Closing a month with a partly paid advisory fee', steps: [
            'The billing team raises the monthly fee invoice against the client engagement and records the agreed payment terms.',
            'One bank deposit settles part of the fee. Allocate the receipt against that invoice and match the deposit to the statement reference.',
            'At close, reconcile the bank balance, carry the unpaid fee into the receivables review and check that the income entry is in the correct period.',
        ] },
        reportingTitle: 'What needs attention before the books close?',
        reports: [
            { name: 'Overdue client balances', detail: 'Review aged invoices alongside unapplied receipts. A payment with a missing reference can make a settled account look overdue.' },
            { name: 'Cash commitments', detail: 'Compare supplier due dates with receipts expected from clients. An invoiced fee and cash available to pay a bill can fall in different weeks.' },
            { name: 'Income and operating costs', detail: 'Read the profit and loss statement by period. Investigate a jump in professional fees or technology costs against the invoices booked that month.' },
        ],
        setup: 'Bring a chart of accounts, a sample service agreement, an anonymised client invoice and the corresponding bank entry. Agree who raises fees, allocates receipts and reviews exceptions before testing a complete month-end cycle.',
        questions: [
            { question: 'Which financial services teams is this page for?', answer: 'It covers the firm’s own finance operations, including those of advisory businesses and financial services offices. Client fee billing, supplier payments and management accounts are typical starting points.' },
            { question: 'How do we handle one receipt for several fees?', answer: 'Identify the payer and the invoices named on the remittance. Allocate the receipt across those invoices and leave any unmatched amount for review before closing the account.' },
            { question: 'Can we review requirements for an existing banking platform?', answer: 'Yes. Bring sample exports, identifiers and settlement timings to the scoping discussion. UnityAlgo can review the data exchange, permissions and reconciliation requirements with your finance team.' },
        ],
    },
} satisfies Record<IndustrySlug, IndustryContent>;
