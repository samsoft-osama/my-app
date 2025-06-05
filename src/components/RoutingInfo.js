"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { createOptimizedBatches, checkBoroughThresholds } from "@/utils/routing";

export default function RoutingInfo({ orders }) {
  const batches = createOptimizedBatches(orders);
  const alerts = checkBoroughThresholds(orders);

  return (
    <div className="space-y-4">
      {alerts.length > 0 && (
        <Alert>
          <AlertDescription>
            {alerts.map((alert, index) => (
              <div key={index} className="text-sm font-medium">
                {alert.message}
              </div>
            ))}
          </AlertDescription>
        </Alert>
      )}

      {Object.entries(batches).map(([borough, boroughBatches]) => (
        <Card key={borough}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{borough}</span>
              <Badge variant="outline">
                {boroughBatches.length} Batch{boroughBatches.length !== 1 ? 'es' : ''}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {boroughBatches.map((batch, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Batch {batch.batchNumber}</span>
                    <Badge>{batch.fleet}</Badge>
                  </div>
                  <div className="text-sm text-gray-500">
                    {batch.orders.length} Orders
                  </div>
                  <div className="mt-2 space-y-1">
                    {batch.orders.map((order) => (
                      <div key={order.id} className="text-sm">
                        #{order.id} - {order.customer.name}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
} 