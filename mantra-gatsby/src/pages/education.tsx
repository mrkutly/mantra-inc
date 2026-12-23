import React from 'react'
import styled from 'styled-components'
import Layout from '../components/layout'
import SEO from '../components/seo'
import Calendar from '../components/Calendar'
import { PageLink } from '../components/styles'

const Introduction = styled.p`
	max-width: 60ch;
	line-height: 1.6;
`

const EducationPage = () => (
	<Layout>
		<SEO title="education" />
		<main>
			<Calendar title="Education" fixedGroup="mantraYouth">
				<Introduction>
					Through <PageLink to="/programs/mantrayouth">Mantra Youth Percussion</PageLink>,
					young musicians from underrepresented communities receive mentorship
					and perform together in a tuition-free ensemble. At our annual{' '}
					<PageLink to="/programs/nnf">Necessary Noise Festival</PageLink>,
					students and professional percussionists share the stage and explore
					different styles of percussion music.
				</Introduction>
				<h2>Events</h2>
			</Calendar>
		</main>
	</Layout>
)

export default EducationPage
