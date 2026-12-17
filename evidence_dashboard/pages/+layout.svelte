<script>
	import '@evidence-dev/tailwind/fonts.css';
	import '../app.css';
	import { EvidenceDefaultLayout } from '@evidence-dev/core-components';
	export let data;
</script>

<EvidenceDefaultLayout
	{data}
	fullWidth={true}
	hideSidebar={true}
	hideTOC={true}
	hideHeader={true}
	hideBreadcrumbs={true}
>
	<slot slot="content" />
</EvidenceDefaultLayout>
