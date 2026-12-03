import type { TracksPage } from 'ferrum-addon'
import { writable } from 'svelte/store'

export const sort_key = writable('index')
export const sort_desc = writable(true)
export const current_playlist_id = writable('')
current_playlist_id.subscribe((id) => {
	// Cannot call get_default_sort_desc() here because it
	// would be called before addon gets initialized
	if (id === 'root') {
		sort_key.set('dateAdded')
		sort_desc.set(true)
	} else {
		sort_key.set('index')
		sort_desc.set(true)
	}
})
export const group_album_tracks = writable(true)
export const tracks_page_item_ids = writable<TracksPage['itemIds']>([])
