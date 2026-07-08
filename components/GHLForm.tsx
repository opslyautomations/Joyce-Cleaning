const FORM_ID = "boGh6rpXBDoxjnrFw5wv";

export default function GHLForm({ id }: { id?: string }) {
  const iframeId = id ? `inline-${FORM_ID}-${id}` : `inline-${FORM_ID}`;

  return (
    <div className="min-h-[646px] w-full overflow-hidden rounded-2xl bg-white shadow-lg shadow-charcoal/5">
      <iframe
        src={`https://api.opslyautomations.com/widget/form/${FORM_ID}`}
        style={{ width: "100%", height: "100%", border: "none", borderRadius: "8px" }}
        id={iframeId}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-activation-type="alwaysActivated"
        data-deactivation-type="neverDeactivate"
        data-form-name="Joyce Cleaning Estimate Form"
        data-height="646"
        data-layout-iframe-id={iframeId}
        data-form-id={FORM_ID}
        title="Joyce Cleaning Estimate Form"
      />
    </div>
  );
}
