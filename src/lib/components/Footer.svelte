<script lang="ts">
	import { logo_g } from '$lib';
</script>

<footer class="footer">
	<div class="container">
		<a href="/" class="footer-link">
			<img src={logo_g} alt="" />
		</a>
		<div class="footer-info">
			<div class="location">서울특별시 광진구 광나루로 43, InvestUp, 32934</div>
			<ul class="info">
				<li><strong>대표이사</strong> 정명재</li>
				<li><strong>사업자등록번호</strong> 220-12-32451</li>
				<li><strong>통신판매업 신고번호</strong> 제2033-경기성남-0324호</li>
				<li><strong>전화번호</strong> 1599-3423</li>
				<li><strong>이메일</strong> qwertymike @naver.com</li>
			</ul>
		</div>
		<hr />
		<div class="footer-meta">
			<ul class="meta">
				<li><a href="/">개인정보처리방침</a></li>
				<li><a href="/">이용약관</a></li>
				<li><a href="/">보안센터</a></li>
				<li><a href="/">웹 접근성 품질인증 마크 획득</a></li>
				<li><a href="/">정책명</a></li>
			</ul>
			<div class="copyright">&copy; 2025 InvestUp Corp. All rights reserved.</div>
		</div>
	</div>
</footer>

<style scoped>
	.footer {
		background-color: var(--gray-background);
	}
	.container {
		padding: var(--space-48) 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-24);
	}
	.footer-link {
		width: var(--width-fit);
		
		img {
			height: 1.5rem;
		}
	}
	.footer-info {
		display: flex;
		flex-direction: column;
		gap: var(--space-24);

		.info {
			display: grid;
			grid-template-columns: 1fr 1fr 1fr;
			gap: var(--spcae-08);
		}
	}
	.footer-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		color: var(--gray-font);

		.meta {
			display: flex;
			align-items: center;
			gap: var(--space-16);
		}
	}
</style>
