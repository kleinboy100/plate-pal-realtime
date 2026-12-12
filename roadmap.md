# Store status recovery

- [x] Check live store status and customer access.
- [x] Recover missed updates and failed reads without falsely reporting closed.
- [x] Verify automatic recovery and customer checkout availability (six tests passed; live customer cart recovered and enabled checkout, without submitting a real order).
- [x] Isolate public status reads from customer session failures; reproduced before, verified open afterwards, network retry recovery and real-meal collection checkout availability (no order submitted); ten tests passed.
- [x] Check installed-app updates on reopening, reconnect and visible polling; deployed installed-app update delivery requires publishing.

# Restore home status and on-arrival payment choices

- [x] Restore the home-page open-status/Proudly South African section.
- [x] Replace online checkout with cash or card (swipe/tap), using the existing cash confirmation flow.
- [x] Remove the Yoco setup panel and update customer-facing payment wording.
- [x] Verify both payment choices share the confirmation request; preview rebuild passed and home status/logo rendered.

# Add Mozk credit to homepage status strip

- [x] Show the requested Mozk Solutions credit opposite the Proudly South African logo; stack it cleanly on mobile.
