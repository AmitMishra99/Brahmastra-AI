import { FileText, Mic, Paperclip, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createMessage } from "../../apis/createMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../../redux/messageSlice";
import { createConversation } from "../../apis/createConversation";
import {
  addConversation,
  setConvTitle,
  setIsNewConversation,
  setSelectedConversation,
} from "../../redux/conversationSlice";
import { updateConversationTitle } from "../../apis/updateConversationTitle";
import { agents } from "../../utils/agents";

const ChatInput = () => {
  const [value, setValue] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("auto");
  const [selectedFile, setSelectedFile] = useState(null);
  const fileRef = useRef(null);
  const dispatch = useDispatch();

  const { selectedConversation, isNewConversation } = useSelector(
    (state) => state.conversation,
  );
  const { messages } = useSelector((state) => state.message);

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];

    if (lastMessage?.agent) {
      setSelectedAgent(lastMessage.agent);
    }
  }, [messages]);

  console.log(selectedFile);
  const handleCreateMessage = async () => {
    const prompt = value.trim();
    if (!prompt) return;

    let conversation = selectedConversation;

    if (!conversation) {
      conversation = await createConversation();

      dispatch(addConversation(conversation));
      dispatch(setSelectedConversation(conversation));
      dispatch(setIsNewConversation(true));
    }

    if (isNewConversation || !selectedConversation) {
      const updatedTitle = await updateConversationTitle({
        id: conversation._id,
        title: prompt,
      });

      dispatch(
        setConvTitle({
          conversationId: conversation._id,
          title: updatedTitle?.title,
        }),
      );

      dispatch(setIsNewConversation(false));
    }

    dispatch(
      addMessage({
        role: "user",
        content: prompt,
        agent: selectedAgent,
      }),
    );

    setValue("");

    const formData = new FormData();
    formData.append("prompt", prompt);
    formData.append("conversationId", conversation._id);
    formData.append("agent", selectedAgent);
    if (selectedFile) {
      formData.append("file", selectedFile);
    }

    const data = await createMessage(formData);
    setSelectedFile(null);

    if (data?.agent) {
      setSelectedAgent(data.agent);
    }

    dispatch(
      addMessage({
        role: "assistant",
        content: data?.response,
        images: data?.images,
        agent: data?.agent,
      }),
    );
  };

  return (
    <div className="w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]">
      <div className="flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3">
        <div className="flex w-[80%] gap-2 pr-2 flex-wrap">
          {agents.map((agent) => {
            const isActive = selectedAgent === agent.id;
            const Icon = agent.icon;
            return (
              <div
                key={agent.id}
                onClick={() => setSelectedAgent(agent.id)}
                className={`flex-shrink-0 cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium border transition-all ${
                  isActive
                    ? "bg-linear-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)]"
                    : "bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.07]"
                }`}
              >
                <Icon
                  size={14}
                  className={isActive ? "text-white" : "text-slate-500"}
                />
                {agent.label}
              </div>
            );
          })}
        </div>

        {selectedFile && (
          <div className="my-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white[0.04 px-3 py-2">
              {selectedFile?.type === "application/pdf" ? (
                <FileText size={16} className="text-red-400" />
              ) : (
                selectedFile?.type.startsWith("image/") && (
                  <img
                    src={URL.createObjectURL(selectedFile)}
                    className="h-10 w-10 rounded-xl object-cover mt-3"
                  />
                )
              )}
              <div>
                <p className="text-xs text-white">{selectedFile?.name}</p>
                <p className="text-[10px] text-slate-500">
                  {Math.ceil(selectedFile.size)}KB
                </p>
              </div>

              <button
                className="ml-2"
                onClick={() => {
                  setSelectedFile(null);
                  fileRef.current.value = null;
                }}
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}
        <textarea
          rows={3}
          onChange={(e) => setValue(e.target.value)}
          value={value}
          placeholder="Ask Anything..."
          className="w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
        />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <input
              type="file"
              accept=".pdf , image/*"
              hidden
              ref={fileRef}
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) setSelectedFile(file);
              }}
            />
            <button
              className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer"
              onClick={() => fileRef.current.click()}
            >
              <Paperclip size={16} />
            </button>

            <button className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer">
              <Mic size={16} />
            </button>
          </div>

          <button
            disabled={!value.trim()}
            onClick={handleCreateMessage}
            className={`flex items-center justify-center w-8 h-8 rounded-lg border-none cursor-pointer transition-all duration-150 ${
              value.trim()
                ? "bg-linear-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white"
                : "bg-white/[0.05] text-slate-600 cursor-not-allowed"
            }`}
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
