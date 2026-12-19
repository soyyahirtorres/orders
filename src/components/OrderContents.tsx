import { formatCurrency } from "../helpers"
import type { OrderItem } from "../types"

type OrderContentsProps = {
    order: OrderItem[]
}

export default function OrderContents({ order }: OrderContentsProps) {
    return (
        <div>
            <h2 className='font-black text-4xl'>Consumo</h2>
            <div className="space-y-3 mt-5">
                {order.length === 0 ? <p>La orden esta vacia</p> : (order.map(item => (
                    <div key={item.id}>
                        <p className="text-lg">
                            {item.name} - {formatCurrency(item.price)}
                        </p>
                        <p className="font-black">
                            Cantidad: {item.quantity} - {formatCurrency(item.quantity * item.price)}
                        </p>
                        <button className="bg-red-600 h-8 w-8 rounded-full text-white font-black">
                            x
                        </button>
                    </div>


                ))

                )}

            </div>

        </div>
    )
}
