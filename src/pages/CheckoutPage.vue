<template>
  <div v-if="step === 'success'" class="min-h-screen bg-white flex items-center justify-center px-4">
    <div class="text-center max-w-md">
      <div class="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
        <Check size="40" class="text-green-600" />
      </div>
      <h1 class="text-3xl text-gray-900 mb-4">Order Placed Successfully!</h1>
      <p class="text-gray-600 mb-2">Thank you for your purchase</p>
      <p class="text-sm text-gray-500 mb-8">
        Order confirmation has been sent to your email
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <Button @click="router.push({ name: 'home' })" variant="outline">
          Continue Shopping
        </Button>
        <Button @click="router.push({ name: 'products' })" class="bg-gray-900">
          View Order (Demo)
        </Button>
      </div>
    </div>
  </div>

  <div v-else class="min-h-screen bg-white pt-8 pb-20">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl text-gray-900 mb-8">Checkout</h1>

      <!-- Progress Steps -->
      <div class="flex items-center justify-center mb-12">
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2" :class="step === 'shipping' ? 'text-gray-900' : 'text-gray-400'">
            <div class="w-8 h-8 rounded-full flex items-center justify-center" :class="step === 'shipping' ? 'bg-gray-900 text-white' : 'bg-gray-200'">
              1
            </div>
            <span class="hidden sm:inline">Shipping</span>
          </div>
          <div class="w-12 h-0.5 bg-gray-200" />
          <div class="flex items-center gap-2" :class="step === 'payment' ? 'text-gray-900' : 'text-gray-400'">
            <div class="w-8 h-8 rounded-full flex items-center justify-center" :class="step === 'payment' ? 'bg-gray-900 text-white' : 'bg-gray-200'">
              2
            </div>
            <span class="hidden sm:inline">Payment</span>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <!-- Form -->
        <div class="lg:col-span-2">
          <div v-if="step === 'shipping'" class="space-y-8">
            <!-- Shipping Address -->
            <div>
              <h2 class="text-xl text-gray-900 mb-6 flex items-center gap-2">
                <MapPin size="24" />
                Shipping Address
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="md:col-span-2">
                  <Label for="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    v-model="shippingData.fullName"
                    class="mt-1"
                  />
                </div>
                <div>
                  <Label for="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    v-model="shippingData.email"
                    class="mt-1"
                  />
                </div>
                <div>
                  <Label for="phone">Phone</Label>
                  <Input
                    id="phone"
                    v-model="shippingData.phone"
                    class="mt-1"
                  />
                </div>
                <div class="md:col-span-2">
                  <Label for="address">Street Address</Label>
                  <Input
                    id="address"
                    v-model="shippingData.address"
                    class="mt-1"
                  />
                </div>
                <div>
                  <Label for="city">City</Label>
                  <Input
                    id="city"
                    v-model="shippingData.city"
                    class="mt-1"
                  />
                </div>
                <div>
                  <Label for="state">State / Province</Label>
                  <Input
                    id="state"
                    v-model="shippingData.state"
                    class="mt-1"
                  />
                </div>
                <div>
                  <Label for="zipCode">ZIP / Postal Code</Label>
                  <Input
                    id="zipCode"
                    v-model="shippingData.zipCode"
                    class="mt-1"
                  />
                </div>
                <div>
                  <Label for="country">Country</Label>
                  <Input
                    id="country"
                    v-model="shippingData.country"
                    class="mt-1"
                  />
                </div>
              </div>
            </div>

            <!-- Shipping Method -->
            <div>
              <h2 class="text-xl text-gray-900 mb-6 flex items-center gap-2">
                <Truck size="24" />
                Shipping Method
              </h2>
              <RadioGroup v-model="shippingMethod">
                <div class="space-y-3">
                  <label class="flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-colors" :class="shippingMethod === 'standard' ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:border-gray-300'">
                    <div class="flex items-center gap-3">
                      <RadioGroupItem value="standard" id="standard" />
                      <div>
                        <p class="text-gray-900">Standard Shipping</p>
                        <p class="text-sm text-gray-600">5-7 business days</p>
                      </div>
                    </div>
                    <span class="text-gray-900">{{ subtotal > 100 ? 'FREE' : '$15.00' }}</span>
                  </label>

                  <label class="flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-colors" :class="shippingMethod === 'express' ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:border-gray-300'">
                    <div class="flex items-center gap-3">
                      <RadioGroupItem value="express" id="express" />
                      <div>
                        <p class="text-gray-900">Express Shipping</p>
                        <p class="text-sm text-gray-600">2-3 business days</p>
                      </div>
                    </div>
                    <span class="text-gray-900">$25.00</span>
                  </label>
                </div>
              </RadioGroup>
            </div>

            <Button
              @click="step = 'payment'"
              size="lg"
              class="w-full bg-gray-900 hover:bg-gray-800"
            >
              Continue to Payment
            </Button>
          </div>

          <div v-if="step === 'payment'" class="space-y-8">
            <!-- Payment Method -->
            <div>
              <h2 class="text-xl text-gray-900 mb-6 flex items-center gap-2">
                <CreditCard size="24" />
                Payment Method
              </h2>
              <RadioGroup v-model="paymentMethod">
                <div class="space-y-3">
                  <label class="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors" :class="paymentMethod === 'credit-card' ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:border-gray-300'">
                    <RadioGroupItem value="credit-card" id="credit-card" />
                    <CreditCard size="20" />
                    <span class="text-gray-900">Credit / Debit Card</span>
                  </label>

                  <label class="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors" :class="paymentMethod === 'bank-transfer' ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:border-gray-300'">
                    <RadioGroupItem value="bank-transfer" id="bank-transfer" />
                    <span class="text-gray-900">Bank Transfer</span>
                  </label>

                  <label class="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors" :class="paymentMethod === 'e-wallet' ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:border-gray-300'">
                    <RadioGroupItem value="e-wallet" id="e-wallet" />
                    <span class="text-gray-900">E-Wallet (PayPal, etc.)</span>
                  </label>
                </div>
              </RadioGroup>
            </div>

            <!-- Card Details (Demo) -->
            <div v-if="paymentMethod === 'credit-card'" class="bg-gray-50 p-6 rounded-lg">
              <h3 class="text-sm text-gray-900 mb-4">Card Information</h3>
              <div class="space-y-4">
                <div>
                  <Label for="cardNumber">Card Number</Label>
                  <Input id="cardNumber" placeholder="1234 5678 9012 3456" class="mt-1" />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <Label for="expiry">Expiry Date</Label>
                    <Input id="expiry" placeholder="MM/YY" class="mt-1" />
                  </div>
                  <div>
                    <Label for="cvv">CVV</Label>
                    <Input id="cvv" placeholder="123" class="mt-1" />
                  </div>
                </div>
                <div>
                  <Label for="cardName">Cardholder Name</Label>
                  <Input id="cardName" placeholder="John Doe" class="mt-1" />
                </div>
              </div>
            </div>

            <div class="flex gap-4">
              <Button
                @click="step = 'shipping'"
                variant="outline"
                size="lg"
                class="flex-1"
              >
                Back
              </Button>
              <Button
                @click="handlePlaceOrder"
                size="lg"
                class="flex-1 bg-gray-900 hover:bg-gray-800"
              >
                Place Order
              </Button>
            </div>

            <p class="text-xs text-center text-gray-500">
              This is a demo checkout. No actual payment will be processed.
            </p>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-gray-50 rounded-lg p-6 sticky top-24">
            <h2 class="text-lg text-gray-900 mb-6">Order Summary</h2>

            <!-- Cart Items -->
            <div class="space-y-4 mb-6 max-h-64 overflow-y-auto">
              <div
                v-for="item in cart"
                :key="`${item.id}-${item.selectedSize}-${item.selectedColor}`"
                class="flex gap-3"
              >
                <div class="w-16 h-20 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
                  <ImageWithFallback
                    :src="item.images[0]"
                    :alt="item.name"
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm text-gray-900 truncate">{{ item.name }}</p>
                  <p class="text-xs text-gray-600">
                    {{ item.selectedSize }} | {{ item.selectedColor }}
                  </p>
                  <p class="text-xs text-gray-600">Qty: {{ item.quantity }}</p>
                  <p class="text-sm text-gray-900 mt-1">${{ (item.price * item.quantity).toFixed(2) }}</p>
                </div>
              </div>
            </div>

            <Separator class="my-6" />

            <div class="space-y-3 text-sm">
              <div class="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${{ subtotal.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{{ shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}` }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Tax (Est.)</span>
                <span>${{ tax.toFixed(2) }}</span>
              </div>
            </div>

            <Separator class="my-6" />

            <div class="flex justify-between mb-6">
              <span class="text-gray-900">Total</span>
              <span class="text-2xl text-gray-900">${{ total.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import { Check, CreditCard, Truck, MapPin } from 'lucide-vue-next'
import ImageWithFallback from '@/components/figma/ImageWithFallback.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Label from '@/components/ui/Label.vue'
import RadioGroup from '@/components/ui/RadioGroup.vue'
import RadioGroupItem from '@/components/ui/RadioGroupItem.vue'
import Separator from '@/components/ui/Separator.vue'

const router = useRouter()
const shopStore = useShopStore()

const step = ref('shipping')
const shippingMethod = ref('standard')
const paymentMethod = ref('credit-card')

const shippingData = ref({
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  country: 'United States'
})

const cart = computed(() => shopStore.cart)
const subtotal = computed(() => shopStore.getCartTotal)
const shippingCost = computed(() => shippingMethod.value === 'express' ? 25 : subtotal.value > 100 ? 0 : 15)
const tax = computed(() => subtotal.value * 0.1) // 10% tax (example)
const total = computed(() => subtotal.value + shippingCost.value + tax.value)

onMounted(() => {
  if (cart.value.length === 0 && step.value !== 'success') {
    router.push({ name: 'cart' })
  }
})

const handlePlaceOrder = () => {
  // Simulate order placement
  step.value = 'success'
  setTimeout(() => {
    shopStore.clearCart()
  }, 1000)
}
</script>