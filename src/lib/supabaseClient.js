import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY in environment.');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function submitTourInquiry(inquiry) {
  const { error } = await supabase.from('tour_inquiries').insert({
    reference_code: inquiry.id,
    package_id: inquiry.packageId,
    package_title: inquiry.packageTitle,
    state: inquiry.state,
    duration_label: inquiry.durationLabel,
    departure_date: inquiry.travelDate,
    pickup_hub: inquiry.pickupHub,
    room_tier: inquiry.roomTier,
    adults: inquiry.adults,
    children: inquiry.children,
    estimated_total_inr: inquiry.grandTotal,
    full_name: inquiry.fullName.trim(),
    phone: inquiry.phone.trim(),
    email: inquiry.email.trim(),
    origin_city: inquiry.city.trim(),
    special_requests: inquiry.notes?.trim() || null,
    status: 'new',
  });

  if (error) {
    throw new Error(error.message || 'Unable to submit tour inquiry.');
  }
}

export async function submitCustomTripPlan(plan) {
  const { error } = await supabase.from('custom_trip_plans').insert({
    region: plan.region,
    selected_spots: plan.selectedSpots,
    trip_style: plan.style,
    travel_window: plan.month,
    budget_per_person: plan.budget,
    full_name: plan.name.trim(),
    phone: plan.phone.trim(),
    status: 'new',
  });

  if (error) {
    throw new Error(error.message || 'Unable to submit custom trip plan.');
  }
}

export async function submitContactInquiry(contact) {
  const { error } = await supabase.from('contact_inquiries').insert({
    full_name: contact.name.trim(),
    phone: contact.phone.trim(),
    message: contact.message.trim(),
    status: 'new',
  });

  if (error) {
    throw new Error(error.message || 'Unable to send callback inquiry.');
  }
}
