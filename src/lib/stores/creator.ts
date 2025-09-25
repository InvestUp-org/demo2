import { writable, type Writable } from 'svelte/store';

type Creator = {
	id: string;
	name: string;
	description: string;
	categoryList?: string[];
	postList?: string[];
};

export let tempCreator: Writable<Creator> = writable({
	id: 'ABC123',
	name: '김선생의 경제교실',
	description:
		'경알못도 쉽게 따라올 수 있는 친절한 경제 강의! 내 지갑을 두둑하게 만드는 경제 상식을 재미있게 배워보세요.'
});
