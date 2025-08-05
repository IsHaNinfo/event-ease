import { Button } from "@/components/ui/button"

export function EventModal({ open, onClose }: { open: boolean; onClose: () => void }) {
    if (!open) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl w-full max-w-md">
                <h2 className="text-xl font-bold mb-6 text-center">Add New Event</h2>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="eventName" className="block text-sm font-medium mb-1">
                            Event Name
                        </label>
                        <input
                            id="eventName"
                            type="text"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                            placeholder="Enter event name"
                        />
                    </div>
                    <div>
                        <label htmlFor="eventType" className="block text-sm font-medium mb-1">
                            Event Type
                        </label>
                        <select
                            id="eventType"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                        >
                            <option value="conference">Conference</option>
                            <option value="webinar">Webinar</option>
                            <option value="workshop">Workshop</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="clientName" className="block text-sm font-medium mb-1">
                            Client Name
                        </label>
                        <input
                            id="clientName"
                            type="text"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                            placeholder="Enter client name"
                        />
                    </div>

                    <div>
                        <label htmlFor="eventDate" className="block text-sm font-medium mb-1">
                            Event Date
                        </label>
                        <input
                            id="eventDate"
                            type="date"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                        />
                    </div>

                    <div>
                        <label htmlFor="address" className="block text-sm font-medium mb-1">
                            Participation Address
                        </label>
                        <input
                            id="address"
                            type="text"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                            placeholder="Enter address"
                        />
                    </div>

                    <div>
                        <label htmlFor="additionalInfo" className="block text-sm font-medium mb-1">
                            Additional Information
                        </label>
                        <textarea
                            id="additionalInfo"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                            placeholder="Any additional information"
                            rows={3}
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" type="button" onClick={onClose}>
                            Close
                        </Button>
                        <Button type="submit">Save Event</Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
