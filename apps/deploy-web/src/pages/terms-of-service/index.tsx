import React from "react";
import Link from "next/link";

import Layout from "@src/components/layout/Layout";
import { CustomNextSeo } from "@src/components/shared/CustomNextSeo";
import { Title } from "@src/components/shared/Title";
import { domainName, UrlService } from "@src/utils/urlUtils";

export function TermsOfService() {
  return (
    <Layout>
      <CustomNextSeo title="Terms of service" url={`${domainName}${UrlService.termsOfService()}`} description="Akash Console Air terms of service." />

      <div className="mx-auto max-w-4xl p-8 leading-relaxed">
        <Title>Akash Console Air Terms of Service</Title>
        <p className="mb-8 italic">Last updated: December 1, 2026</p>
        <p className="mb-4">
          These Akash Console Air Terms of Service (these &quot;Terms&quot; or this &quot;Agreement&quot;) are a contract between you and Overclock Labs, Inc.
          (&quot;Overclock Labs,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) and govern your access to and use of the Hosted Interface of Akash
          Console Air (as defined in Section 1.1), a permissionless interface for accessing the Akash Network software protocol and leasing computing resources
          directly onchain (together with all related components, the &quot;Services&quot;). If you instead prefer a managed experience in which you pay with a
          debit or credit card through our payment processor and receive prepaid Compute Credits (as defined in the Akash Console Terms of Service), that
          experience is the managed Akash Console and is governed by the separate Akash Console Terms of Service, not by this Agreement. These Terms apply only
          to your use of Akash Console Air. If you also use the managed Akash Console, the Akash Console Terms of Service govern that use, and in the event of
          any conflict between the two, the terms for the product you are using at the time govern.
        </p>
        <p className="mb-4">
          By accessing or using any portion of the Services, or, if earlier, by clicking on an &quot;I Agree&quot; button or a check box presented with these
          Terms, you agree to comply with and be bound by these Terms and any materials expressly incorporated herein. If you do not agree, you are not
          authorized to access or use any of the Services and may not use the Services.
        </p>
        <p className="mb-4 font-bold">
          THESE TERMS INCLUDE A WAIVER OF ANY RIGHT TO PARTICIPATE IN A CLASS ACTION, AS WELL AS A MANDATORY ARBITRATION CLAUSE THAT GOVERNS RESOLUTION OF
          CERTAIN DISPUTES AND WAIVES YOUR RIGHT TO SUE IN COURT OR HAVE A TRIAL BY JURY. PLEASE READ SECTION 12 CAREFULLY.
        </p>
        <p className="mb-4 font-bold">Important Definitions: As used throughout this Agreement, the following terms have the following meanings.</p>
        <ul className="mb-4 list-disc pl-8">
          <li className="mb-2">
            <strong>&quot;Digital Asset&quot;</strong> means any cryptographic digital representation of value that functions as a medium of exchange, unit of
            account, or store of value compatible with a blockchain protocol of a computer network.
          </li>
          <li className="mb-2">
            <strong>&quot;Digital Asset Address&quot;</strong> means the alphanumeric identifier that represents a destination for a Digital Asset transaction.
          </li>
          <li className="mb-2">
            <strong>&quot;Digital Asset Wallet&quot;</strong> means a software application or other mechanism that provides a means for holding, storing,
            transferring, and receiving Digital Assets.
          </li>
          <li className="mb-2">
            <strong>&quot;Person&quot;</strong> means, without limitation, any natural person, individual, association, partnership, corporation, company, or
            other form of organization, group, or entity.
          </li>
          <li className="mb-2">
            <strong>&quot;Prohibited Jurisdiction&quot;</strong> means any jurisdiction where use of the Services would be illegal or violate applicable law.
          </li>
          <li className="mb-2">
            <strong>&quot;Sanctions Law&quot;</strong> means, without limitation, any export restriction, end-user restriction, antiterrorism law, anti-money
            laundering law, economic sanction, financial sanction, and trade embargo imposed, administered, or enforced by the U.S., including the U.S.
            Department of Treasury&apos;s Office of Foreign Asset Control Designated Nationals and Blocked Persons (&quot;SDN&quot;) List, the U.S. Department
            of State, and the U.S. Department of Commerce, the United Nations Security Council, the European Union, the United Kingdom, or any other applicable
            national, regional, provincial, state, municipal, or local law or regulation (each as amended from time to time).
          </li>
          <li className="mb-2">
            <strong>&quot;Sanctioned Person&quot;</strong> means, without limitation, any Person or Digital Asset Address that is subject to any Sanctions Law,
            any Person directly or indirectly owned fifty percent or more by one or more such Persons, or any Digital Asset Wallet associated with any such
            Person.
          </li>
          <li className="mb-2">
            <strong>&quot;Sanctioned Jurisdiction&quot;</strong> means, without limitation, any jurisdiction comprehensively sanctioned or embargoed by the
            United States, the United Nations, the European Union, or the United Kingdom, as such sanctions and embargoes are in effect from time to time. The
            jurisdictions in which the Services are unavailable may change without notice as sanctions are imposed or lifted, and we may restrict access from
            any such jurisdiction.
          </li>
        </ul>
        <h2 className="mb-2 text-xl">1. The Services</h2>
        <h3 className="mb-2 text-lg">1.1 Akash Console Air</h3>
        <p className="mb-4">
          Akash Console Air is a permissionless interface to the Akash network software protocol (the &quot;Protocol&quot;) that Overclock Labs makes available
          at air.akash.network (the &quot;Hosted Interface&quot;) and as open-source software you may run yourself. These Terms govern your use of the Hosted
          Interface. If you run your own copy of the software, your use of that software is governed by its open-source license. Using your own Digital Asset
          Wallet, you may lease computing infrastructure resources, such as access to virtual machines, GPU/TPU instances, memory, storage, and other compute
          resources (&quot;Resources&quot;), from third-party providers, which may or may not include Overclock Labs (&quot;Providers&quot;). You publish a
          request for Resources, a Provider may bid to fulfill it, and you may select a Provider&apos;s bid. Any terms about the Resources, including technical
          support, are between you and the Provider. Overclock Labs will not be responsible or liable for any Resources, including technical support, security
          updates, or patches. Akash Console Air is permissionless and non-custodial: Overclock Labs does not operate an account for you, does not take custody
          of your funds, and does not issue Compute Credits.
        </p>
        <h3 className="mb-2 text-lg">1.2 The Protocol</h3>
        <p className="mb-4">
          The Protocol runs on the Akash blockchain, a public blockchain network hosted by a network of unaffiliated third-party node operators whose nodes host
          the Akash blockchain&apos;s distributed ledger and validate and facilitate Digital Asset transactions performed thereon. The Protocol enables users to
          perform transactions with Digital Assets compatible with the underlying blockchain network. Akash Console Air is one but not the exclusive means of
          accessing the Protocol. The Protocol itself is composed of open-source or source-available self-executing smart contracts and is hosted by a network
          of unaffiliated third-party node operators. You acknowledge and agree that we do not control the Protocol or any Digital Assets compatible with the
          Protocol, and we do not have control over any Digital Asset transactions conducted on the Protocol. You also acknowledge and agree that your
          interactions, including Digital Asset transactions, are not interactions with us. You further understand and agree that we do not operate, own, or
          control the Protocol&apos;s staking mechanism or governance mechanism.
        </p>
        <h2 className="mb-2 text-xl">2. Eligibility</h2>
        <p className="mb-4">
          In connection with your access and use of the Services, you represent and warrant that you are at least 18 years old and capable of forming a binding
          contract with Overclock Labs in your respective jurisdiction. If you are accessing or using the Services on behalf of a legal entity or other
          organization, you represent and warrant that you are authorized to agree to these Terms on its behalf. You further represent and warrant that you are
          not, and are not acting on behalf of, a Sanctioned Person or a Person that is a resident of or headquartered in a Sanctioned Jurisdiction or a
          Prohibited Jurisdiction.
        </p>
        <h2 className="mb-2 text-xl">3. Digital Asset Wallets</h2>
        <h3 className="mb-2 text-lg">3.1 In General</h3>
        <p className="mb-4">
          To lease Resources through the Services, you must connect a Digital Asset Wallet. Your relationship with the Digital Asset Wallet provider is governed
          by the terms and provisions of that provider&apos;s agreement with you. By connecting your Digital Asset Wallet, you agree to be bound by this
          Agreement. We reserve the right, in our sole discretion, to prohibit certain Digital Asset Addresses from being able to connect to or use the
          Services.
        </p>
        <h3 className="mb-2 text-lg">3.2 Non-Custodial</h3>
        <p className="mb-4">
          The Services are purely non-custodial. We do not have custody, possession, or control of your Digital Assets at any time. You own and control all
          Digital Assets held in your Digital Asset Wallet. As the owner of the Digital Assets, you bear all risk of loss of the Digital Assets. Overclock Labs
          will not be liable for Digital Asset fluctuations or other loss associated with your use of a Digital Asset Wallet.
        </p>
        <h3 className="mb-2 text-lg">3.3 Security</h3>
        <p className="mb-4">
          You are solely responsible for the custody of the cryptographic private keys associated with any Digital Asset Wallet you use or connect to the
          Services. You should never share your Digital Asset Wallet&apos;s credentials or seed phrase with anyone. We accept no responsibility or liability to
          you in connection with your use of a Digital Asset Wallet. We make no representations or warranties regarding how any of the Services will interact or
          operate with any specific Digital Asset Wallet.
        </p>
        <h2 className="mb-2 text-xl">4. Payment: Onchain and Per-Block; No Credits; No Refunds</h2>
        <h3 className="mb-2 text-lg">4.1 Onchain, Per-Block Payment</h3>
        <p className="mb-4">
          You pay for Resources per block, onchain, in Digital Assets, directly to the Provider through the Protocol. Prices for Resources are set by Providers,
          not by Overclock Labs, and Overclock Labs is not a party to your payment to a Provider (except where Overclock Labs is itself the Provider). Akash
          Console Air does not use accounts managed by Overclock Labs and does not issue, hold, or redeem Compute Credits. Delivery of access to Resources is
          performed solely by the Provider upon your successful onchain payment.
        </p>
        <h3 className="mb-2 text-lg">4.2 Non-Custodial Settlement; No Refunds</h3>
        <p className="mb-4">
          Overclock Labs never takes custody, possession, or control of your Digital Assets, and does not process, carry out, facilitate, or hold your payments,
          and therefore cannot refund or reverse any of your payments. Because you must transact directly onchain with a Provider and your payments settle
          through the Protocol, all payments are final and irreversible when confirmed, and refunds do not apply. Neither Overclock Labs nor any other party can
          reverse, cancel, or refund an onchain payment. You are solely responsible for the amounts and Digital Asset Addresses involved in each transaction;
          Digital Assets sent in error may be irretrievably lost.
        </p>
        <h3 className="mb-2 text-lg">4.3 Blockchain Fees</h3>
        <p className="mb-4">
          Blockchain transactions require the payment of transaction fees to the appropriate network&apos;s nodes, miners, validators, or operators
          (&quot;Blockchain Fees&quot;). You will be solely responsible to pay the Blockchain Fees for any transaction that you initiate via the Protocol or the
          Services. Blockchain Fees are neither levied directly by Overclock Labs nor paid to or shared with Overclock Labs in any way, but rather are
          determined by your use of the Protocol and the rules placed by corresponding blockchain communities at large. You acknowledge and agree that Overclock
          Labs has no control over Blockchain Fees and in no event will Overclock Labs be responsible to you or any other party for the payment, repayment,
          refund, disbursement, indemnity, or for any other aspect of your use or transmission of Blockchain Fees.
        </p>
        <h3 className="mb-2 text-lg">4.4 Taxes</h3>
        <p className="mb-4">
          It is your sole responsibility to determine whether and to what extent any taxes apply to activity you conduct through the Services, and to withhold,
          collect, report, and remit the correct amounts of taxes to the appropriate tax authorities. No communication or information provided to you by
          Overclock Labs is intended as, or considered or construed as, legal or tax advice.
        </p>
        <h2 className="mb-2 text-xl">5. Risk Disclosures</h2>
        <p className="mb-4">
          You understand, accept, and agree to assume all of the various risks involved in using, holding, transacting, and transferring Digital Assets and the
          use of the Services, including all of the risks set forth in this Section.
        </p>
        <ul className="mb-4 list-disc pl-8">
          <li className="mb-2">
            Digital Assets and the software, networks, protocols, and systems they interact with are complex, and their terms, features, or risks may not be
            readily or fully understood.
          </li>
          <li className="mb-2">
            Digital Assets will be irretrievably lost if sent to the wrong Digital Asset Address or in a form not supported by the underlying blockchain.
            Neither Overclock Labs nor any other third party is capable of reversing erroneous Digital Asset transfers or retrieving any lost Digital Assets
            transferred in error.
          </li>
          <li className="mb-2">
            The Protocol may be subject to forks or attacks on the security, integrity, or operation of the networks, which may affect the Services, any Digital
            Asset, or the value of any Digital Asset.
          </li>
          <li className="mb-2">
            Any Digital Asset, the Protocol, or the Services may be targeted by malicious persons, including through malware, hacking, phishing, double
            spending, spoofing, sybil attacks, social engineering, mining attacks, distributed denial of service, and blockchain forks.
          </li>
          <li className="mb-2">
            Digital Assets may decrease in value or lose all value in a short period of time or permanently. Digital Assets are generally considered a high-risk
            asset class, and you must exercise prudent judgment when transacting with them.
          </li>
          <li className="mb-2">
            Digital Assets held by a decentralized application like the Protocol or in Digital Asset Wallets are not protected deposits and are not protected by
            any deposit protection scheme, such as the Federal Deposit Insurance Corporation (&quot;FDIC&quot;).
          </li>
          <li className="mb-2">
            Smart contract transactions automatically execute and settle, and blockchain-based transactions are irreversible when confirmed. The cost and speed
            of transacting can be variable and may increase dramatically at any time.
          </li>
          <li className="mb-2">
            Many public blockchain networks, including the Protocol, store transaction data publicly and permanently. When you use such networks, you
            intentionally make your transaction data public and acknowledge that this data cannot be deleted, removed, or reversed.
          </li>
          <li className="mb-2">
            We are subject to an extensive and rapidly evolving regulatory landscape, and any change to any law or regulation could adversely impact our ability
            to offer the Services or your use of the Services.
          </li>
        </ul>
        <h2 className="mb-2 text-xl">6. Prohibited Use</h2>
        <p className="mb-4">
          You may not use the Services to engage in any of the following categories of activity (each a &quot;Prohibited Use&quot;). The specific types of
          activities listed below are representative, but not exhaustive.
        </p>
        <ul className="mb-4 list-disc pl-8">
          <li className="mb-2">
            Unlawful activity, including any activity that would violate, or assist in violation of, any law, statute, ordinance, or regulation, or any
            sanctions program, or that would involve proceeds of any unlawful activity.
          </li>
          <li className="mb-2">
            Activity that abuses, harms, or interferes with other users or with the Services, the underlying blockchain networks, or any functionality with
            which the Services interact, including attempts to gain unauthorized access to or disrupt any part of the Services or any underlying blockchain.
          </li>
          <li className="mb-2">
            Fraud, or providing false, inaccurate, or misleading information with the intent to unlawfully obtain the property of another.
          </li>
          <li className="mb-2">
            Intellectual property infringement, or violation of the publicity, privacy, or other legal rights of others, or unauthorized use of the intellectual
            property, names, or logos of Overclock Labs or Akash.
          </li>
        </ul>
        <p className="mb-4">
          You further represent and warrant that you: (a) will abide by all applicable laws of the jurisdiction where you are located; (b) will comply with all
          local, national, and international practices regarding internet use; (c) will bear full responsibility for all activity that occurs in connection with
          your use or access to the Services; and (d) are the legal and rightful owner of the Digital Assets in the Digital Asset Wallet you use with the
          Services.
        </p>
        <h2 className="mb-2 text-xl">7. Sanctions &amp; Export Controls</h2>
        <p className="mb-4">
          You may not use the Services or lease any Resources in, or for the benefit of, any Sanctioned Person, Sanctioned Jurisdiction, or Prohibited
          Jurisdiction, or in any manner that would violate any Sanctions Law. We do not claim, and we cannot guarantee, that the Services or any Resources are
          or will be appropriate or available for any location or jurisdiction, comply with the laws of any location or jurisdiction, or comply with laws
          governing export, import, or foreign use.
        </p>
        <h2 className="mb-2 text-xl">8. Changes, Suspension, and Termination</h2>
        <p className="mb-4">
          Overclock Labs may, at its discretion and without liability to you, with or without prior notice and at any time, modify, discontinue, temporarily or
          permanently, all or any portion of the Services. Overclock Labs will not be liable for any losses suffered by you resulting from any modification of
          the Services or from any suspension or termination of your access to all or a portion of the Services. You acknowledge that Digital Asset values may
          fluctuate during any period during which the Services have been suspended and agree that Overclock Labs will have no liability for any such
          fluctuations. Overclock Labs may cooperate with any law enforcement authority, court order, or other legal process requesting or directing disclosure
          of information about you or your use of the Services, including Digital Asset Addresses.
        </p>
        <h2 className="mb-2 text-xl">9. Intellectual Property</h2>
        <p className="mb-4">
          The Services and their entire contents, features, and functionality, except any open source software, are owned by Overclock Labs, its licensors, or
          other providers of such material and are protected by applicable and international intellectual property and proprietary rights laws. We grant you a
          non-sublicensable, non-transferable, and non-exclusive right to access and use the Services solely as permitted by these Terms. Overclock Labs&apos;
          name, the terms &quot;Akash,&quot; &quot;Akash Network,&quot; &quot;Akash Console,&quot; and &quot;Akash Console Air,&quot; and all related names,
          logos, product and service names, designs, and slogans are trademarks of Overclock Labs, its affiliates, or licensors, and you agree not to use them
          without the prior express written permission of Overclock Labs.
        </p>
        <h2 className="mb-2 text-xl">10. Relationship of the Parties</h2>
        <p className="mb-4">
          Overclock Labs is not your broker, intermediary, agent, or advisor and has no fiduciary relationship or obligation to you in your use of the Services.
          Overclock Labs does not provide investment, tax, or legal advice, and you are solely responsible for any transaction, investment, strategy, decision,
          or other act that you make when using the Services.
        </p>
        <h2 className="mb-2 text-xl">11. WARRANTY DISCLAIMER</h2>
        <p className="mb-4 font-bold">
          YOUR USE OF THE SERVICES AND ANY SERVICES CONTENT IS AT YOUR SOLE RISK. THE SERVICES, THE PROTOCOL, AND ANY PRODUCT, SERVICE, OR OTHER ITEM PROVIDED
          BY OR ON BEHALF OF OVERCLOCK LABS ARE PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS. TO THE FULLEST EXTENT LEGALLY PERMISSIBLE,
          OVERCLOCK LABS EXPLICITLY DISCLAIMS ANY AND ALL REPRESENTATIONS OR WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING THE
          WARRANTIES OF MERCHANTABILITY, NON-INFRINGEMENT, AND FITNESS FOR A PARTICULAR PURPOSE. OVERCLOCK LABS DOES NOT REPRESENT OR WARRANT THAT ACCESS TO THE
          SERVICES OR THE PROTOCOL WILL BE CONTINUOUS, UNINTERRUPTED, TIMELY, SECURE, OR FREE FROM DEFECTS OR ERRORS. THE FOREGOING DOES NOT AFFECT ANY
          WARRANTIES THAT CANNOT BE EXCLUDED OR LIMITED UNDER APPLICABLE LAW.
        </p>
        <h2 className="mb-2 text-xl">12. Dispute Resolution, Waiver of Class Action, and Mandatory Arbitration</h2>
        <p className="mb-4">
          Please read this section carefully because it waives any right to participate in any class action or other representative action or proceeding,
          requires you to arbitrate certain disputes, and limits the ways in which you can seek relief.
        </p>
        <h3 className="mb-2 text-lg">12.1 Waiver of Class Actions and Jury Trial</h3>
        <p className="mb-4">
          To the extent permissible by law, any claim, controversy, or dispute arising out of or related to this Agreement or any products or services provided
          in connection with the Services (each a &quot;Dispute&quot;) must be brought in your individual capacity, and not as a plaintiff or class member in
          any putative class, collective action, or representative proceeding. You agree that, by entering into this Agreement, you are waiving the right to a
          trial by jury and the right to participate in a class action.
        </p>
        <h3 className="mb-2 text-lg">12.2 Informal Resolution</h3>
        <p className="mb-4">
          Before filing a claim against Overclock Labs, you agree to try to resolve the Dispute by first emailing{" "}
          <Link href="mailto:legal@ovrclk.com" target="_blank" rel="noopener noreferrer">
            legal@ovrclk.com
          </Link>{" "}
          with a description of your claim and proof of your relationship with Overclock Labs. If we cannot resolve the Dispute within sixty days of our receipt
          of your first email, you or Overclock Labs may then submit the Dispute to binding arbitration as provided herein.
        </p>
        <h3 className="mb-2 text-lg">12.3 Arbitration Agreement</h3>
        <p className="mb-4">
          With only limited exceptions as described in Section 12.4, all Disputes between you and Overclock Labs must be resolved by final and binding
          arbitration administered by the American Arbitration Association (&quot;AAA&quot;) under its Consumer Arbitration Rules if you are an individual using
          the Services primarily for personal, family, or household purposes, and otherwise under its Commercial Arbitration Rules, each as then in effect; if
          you are located outside the United States, the arbitration shall instead be administered by the AAA&apos;s International Centre for Dispute Resolution
          under its International Arbitration Rules (together, the &quot;Arbitration Rules&quot;). This Agreement affects interstate commerce, and the
          enforceability of this Section 12 will be governed by the Federal Arbitration Act.
        </p>
        <p className="mb-4 font-bold">
          BY AGREEING TO BINDING ARBITRATION, YOU AND OVERCLOCK LABS EXPRESSLY WAIVE THE RIGHT TO FORMAL COURT PROCEEDINGS INCLUDING WITHOUT LIMITATION TRIAL BY
          JURY AND CLASS ACTION.
        </p>
        <p className="mb-4">
          These Terms shall govern any conflict between the Arbitration Rules and these Terms. Payment of filing, administration, and arbitrator fees will be
          governed by the Arbitration Rules. The binding arbitration shall be administered in New York, New York by the AAA under the Arbitration Rules, and
          judgment upon the award rendered by the arbitrator may be entered in any court having jurisdiction. A single arbitrator shall preside, and proceedings
          shall be conducted remotely to the maximum extent possible. Both parties shall seek to agree upon the arbitrator within fourteen (14) days of the
          request for arbitration, and if no such agreement is reached, the AAA shall appoint the arbitrator within seven (7) days thereafter, or as soon as is
          practicable and in accordance with AAA&apos;s usual procedures concerning the appointment of arbitrators. If available, an arbitrator with experience
          in the field of software enterprise will be selected. Each party shall pay its own expenses in such arbitration, including its attorneys&apos; fees,
          subject to reapportionment by the arbitrator in a final award. Initial filing fees shall be paid by the party that initiates the arbitration. The
          language of the arbitration shall be English. If any proceeding is brought for the enforcement of these Terms, then the successful or prevailing party
          shall be entitled to recover reasonable attorneys&apos; fees and other costs incurred in such proceeding in addition to any other relief to which it
          may be entitled. Any interim or provisional relief that would be available from a court of law shall be available in accordance with the rules of AAA,
          however, nothing in these Terms shall preclude the parties from obtaining preliminary injunctive relief in a court of competent jurisdiction located
          in New York, New York if necessary to prevent irreparable harm pending the conclusion of any arbitration. The award of the arbitrator shall be
          accompanied by a reasoned opinion. The final arbitration award may be confirmed in a state or federal court located in New York, New York and the
          parties agree to waive any claim of improper venue or forum non conveniens. The parties expressly agree that any arbitration demand, service of
          process, notice of motion or other legal documents in connection with any arbitration or enforcement proceedings may be served either by first class
          mail, postage prepaid, or by overnight courier service (e.g., FedEx or DHL), addressed to a party at its address for notice, and that such mailing
          shall be deemed good and sufficient service. The parties expressly agree that, with the exception of an arbitration demand or service of process, they
          shall accept motions or other legal documents in connection with any arbitration or enforcement proceedings by email to their address indicated for
          notice, or to their legal counsel, if represented by counsel. Except as may be required by law, neither a party nor an arbitrator may disclose the
          existence, content, or results of any arbitration hereunder without the prior written consent of both parties.
        </p>
        <h3 className="mb-2 text-lg">12.4 Excepted Claims</h3>
        <p className="mb-4">
          Notwithstanding this Section, you and Overclock Labs may bring an individual small claims action in any small claims court of competent jurisdiction,
          or seek only a temporary restraining order or injunction for alleged breach of confidentiality obligations or alleged infringement or misappropriation
          of intellectual property in any court having jurisdiction, in each case brought as an individual action and not on a class or representative basis.
        </p>
        <h3 className="mb-2 text-lg">12.5 Confidentiality</h3>
        <p className="mb-4">
          Overclock Labs, the arbitrator, and you will each maintain the confidentiality of any arbitration proceedings, judgments, and awards, including
          information gathered and produced during the arbitration.
        </p>
        <h3 className="mb-2 text-lg">12.6 Time for Filing</h3>
        <p className="mb-4">
          Any arbitration must be commenced by filing a demand for arbitration within one year after the date the party asserting the claim first knows or
          reasonably should know of the act, omission, or default giving rise to the claim. If applicable law prohibits a one-year limitation period, any claim
          must be asserted within the shortest period permitted by applicable law. A claim not filed within that period is permanently barred.
        </p>
        <h3 className="mb-2 text-lg">12.7 Severability of Arbitration Provisions</h3>
        <p className="mb-4">
          If any portion of this Section 12 is found to be unenforceable or unlawful for any reason, the unenforceable or unlawful provision shall be severed
          from these Terms, and such severance shall have no impact on the remainder of this Section 12. To the extent that any claims must therefore proceed on
          a class, collective, consolidated, or representative basis, such claims must be litigated in a civil court of competent jurisdiction and not in
          arbitration, and litigation of those claims shall be stayed pending the outcome of any individual claims in arbitration. If any provision in this
          Section 12 is found to prohibit an individual claim seeking public injunctive relief, that provision shall have no effect to the extent such relief
          may be sought outside of arbitration. The remainder of this Section 12 shall remain in full force and effect.
        </p>
        <h2 className="mb-2 text-xl">13. Governing Law</h2>
        <p className="mb-4">
          This Agreement shall be governed by, and construed and enforced in accordance with, the laws of Texas, without regard to conflict of law rules or
          principles that would cause the application of the laws of any other jurisdiction. You agree that Overclock Labs may initiate a proceeding relating to
          the enforceability or validity of Overclock Labs&apos; intellectual property rights in any court of competent jurisdiction. With respect to any
          proceeding not subject to arbitration under this Agreement, the federal and state courts located in Texas will have exclusive jurisdiction, and you
          waive any objection to venue in any such courts.
        </p>
        <h2 className="mb-2 text-xl">14. Miscellaneous</h2>
        <h3 className="mb-2 text-lg">14.1 Assignment</h3>
        <p className="mb-4">
          Any attempt that you make to assign, novate, or transfer your rights, interests, liabilities, or obligations is null and void unless you have received
          Overclock Labs&apos; prior written consent. Overclock Labs reserves the right to assign our rights without restriction, including to any of Overclock
          Labs&apos; affiliates or subsidiaries, or to any successor in interest of any business associated with the Services.
        </p>
        <h3 className="mb-2 text-lg">14.2 Indemnification</h3>
        <p className="mb-4">
          You agree to defend, indemnify, and hold harmless Overclock Labs, its affiliates, licensors, and service providers, and their respective officers,
          directors, employees, contractors, agents, suppliers, successors, and assigns from and against any claims, liabilities, damages, judgments, awards,
          losses, costs, expenses, or fees (including reasonable attorneys&apos; fees) arising out of or relating to your violation of these Terms, your use of
          the Services, or any third party&apos;s access or use of the Services using any device, Digital Asset Wallet, or other mechanism that you own or
          control.
        </p>
        <h3 className="mb-2 text-lg">14.3 Limitation of Liability</h3>
        <p className="mb-4 font-bold">
          TO THE FULLEST EXTENT PROVIDED BY LAW, IN NO EVENT WILL OVERCLOCK LABS OR ITS AFFILIATES, SERVICE PROVIDERS, OR THEIR RESPECTIVE OFFICERS, DIRECTORS,
          AGENTS, OR EMPLOYEES BE LIABLE FOR ANY INDIRECT, SPECIAL, INCIDENTAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR ANY DAMAGES FOR LOST PROFITS,
          LOST REVENUES, OR LOSS OF DATA, ARISING OUT OF OR IN CONNECTION WITH THESE TERMS OR THE SERVICES. THE AGGREGATE LIABILITY OF OVERCLOCK LABS ARISING
          OUT OF OR RELATING TO THESE TERMS OR THE SERVICES WILL NOT EXCEED ONE HUNDRED U.S. DOLLARS ($100). THE FOREGOING DOES NOT AFFECT ANY LIABILITY THAT
          CANNOT BE EXCLUDED OR LIMITED UNDER APPLICABLE LAW.
        </p>
        <h3 className="mb-2 text-lg">14.4 Force Majeure</h3>
        <p className="mb-4">
          Overclock Labs shall not be held liable for delays, failure in performance, or interruption of Services that result directly or indirectly from any
          cause or condition beyond our reasonable control.
        </p>
        <h3 className="mb-2 text-lg">14.5 Entire Agreement</h3>
        <p className="mb-4">
          These Terms and every other term or provision applicable to you, including any document incorporated by reference herein, constitute the entire
          agreement and understanding between you and Overclock Labs as to the subject matter hereof, and supersede any and all prior discussions, agreements,
          and understandings of any kind. These Terms do not govern your use of the managed Akash Console, which is governed by the Akash Console Terms of
          Service.
        </p>
        <h3 className="mb-2 text-lg">14.6 Notice; Translation</h3>
        <p className="mb-4">
          Any notices or other communications provided by us under these Terms will be posted online, in the Services, or through other electronic
          communication. You consent to receive electronically all communications, agreements, documents, notices, and disclosures that we provide in connection
          with your use of the Services. These Terms are set forth in the English language, which shall prevail over any translation.
        </p>
        <h3 className="mb-2 text-lg">14.7 Amendments</h3>
        <p className="mb-4">
          We may amend these Terms from time to time. We will post any changes through the Services and update the &quot;Last updated&quot; date above. If we
          make a material change, we will provide notice through the Services before the change takes effect. Other changes take effect when posted.
          Notwithstanding the foregoing, we will notify you through the Services of any changes to Section 12 at least ten (10) days before the change takes
          effect. By continuing to use the Services after any changes take effect, you agree to be bound by those changes. If you do not agree to the changes,
          you may stop using the Services.
        </p>
        <h3 className="mb-2 text-lg">14.8 Privacy</h3>
        <p className="mb-4">
          To understand how Overclock Labs collects, uses, and shares information about you, please review our{" "}
          <Link href={UrlService.privacyPolicy()}>Privacy Policy</Link>.
        </p>
        <h3 className="mb-2 text-lg">14.9 Severability</h3>
        <p className="mb-4">
          If any provision of these Terms is held invalid or unenforceable, that provision will be enforced to the maximum extent permissible and the remaining
          provisions will remain in full force and effect.
        </p>
        <h3 className="mb-2 text-lg">14.10 Assumption of Risk; Non-Reliance</h3>
        <p className="mb-4">
          You represent that you have read and understand the risks described in Section 5, accept them, and are able to bear any financial or other loss
          associated with your use of the Services. You are not relying on any communication of Overclock Labs as advice or as a recommendation to engage in any
          transaction involving Digital Assets, and you have made your own independent decision that using the Services is suitable and appropriate for you.
        </p>
        <h3 className="mb-2 text-lg">14.11 Release</h3>
        <p className="mb-4">
          To the maximum extent permitted by applicable law, you waive all claims against Overclock Labs and its affiliates, and their respective officers,
          employees, and agents, arising out of or related to the risks described in these Terms or to any dispute you have with a Provider or other user of the
          Protocol. You also waive Section 1542 of the California Civil Code, and any similar statute or law of any other jurisdiction, which provides: &quot;A
          general release does not extend to claims that the creditor or releasing party does not know or suspect to exist in his or her favor at the time of
          executing the release and that, if known by him or her, would have materially affected his or her settlement with the debtor or released party.&quot;
        </p>
        <h3 className="mb-2 text-lg">14.12 Survival</h3>
        <p className="mb-4">
          All provisions of these Terms that by their nature should survive the end of your use of the Services will survive, including Sections 4, 5, and 9
          through 14.
        </p>
        <h3 className="mb-2 text-lg">14.13 Nonwaiver</h3>
        <p className="mb-4">
          Overclock Labs&apos; failure or delay in exercising any right, power, or privilege under these Terms will not operate as a waiver of it.
        </p>
        <h3 className="mb-2 text-lg">14.14 Third Party Beneficiaries</h3>
        <p className="mb-4">
          Nothing in these Terms is intended to confer any rights on any person other than you, Overclock Labs, and their respective successors and permitted
          assigns.
        </p>
      </div>
    </Layout>
  );
}

export default TermsOfService;
